require('dotenv').config(); //load environment keys first
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const Groq = require('groq-sdk');
const bcrypt = require('bcrypt'); 

const app = express();
app.use(cors());
app.use(express.json());

const groqApiKey = process.env.GROQ_API_KEY;
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Passwords are saved as unreadable mathematical hashes
const usersDatabase = [{
    username: "Test User",
    email: "test@example.com",
    passwordHash: "$2b$10$wK1RkGqQ8r6S7P9N2kYwOeA9u9x9UvC9H3nE8X7gG2vD9z8v7u6tS" 
  }];

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Missing email or password fields." });
    }
    const user = usersDatabase.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) {
      return res.status(401).json({ success: false, message: "Username or password wrong" });
    }
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Username or password wrong" });
    }
    return res.status(200).json({ success: true, username: user.username });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server authentication error." });
  }
});

//Encrypts plain text before storing
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    //Check if user already exists
    const existingUser = usersDatabase.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (existingUser) {
      return res.status(400).json({ success: false, message: "An account with that email already exists." });
    }

    //Scramble the password with 10 salt rounds 
    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      username: username.trim(),
      email: email.trim(),
      passwordHash: encryptedPassword 
    };

    usersDatabase.push(newUser);
    console.log(`New secure profile registered for: ${username}`);
    return res.status(201).json({ success: true, username: newUser.username });

  } catch (err) {
    console.error("Registration Crash Error:", err.message);
    return res.status(500).json({ success: false, message: "Internal server registration error." });
  }
});

function searchResearchVault(userQuery) {
  try {
    const vaultPath = path.join(__dirname, 'sickle_cell_research_vault.txt');
    if (!fs.existsSync(vaultPath)) return "";

    const rawText = fs.readFileSync(vaultPath, 'utf-8');
    const lines = rawText.split('\n');
    
    const matchedLines = lines.filter(line => 
      userQuery.toLowerCase().split(' ').some(word => word.length > 4 && line.toLowerCase().includes(word))
    );

    return matchedLines.slice(0, 10).join('\n').substring(0, 2000);
  } catch (err) {
    return "";
  }
}

app.put('/api/auth/update-profile', async (req, res) => {
  try {
    const { currentEmail, newUsername, newPassword } = req.body;

    if (!currentEmail) {
      return res.status(400).json({ success: false, message: "Current user email is required to identify the profile." });
    }

    // Locate the user inside the array
    const user = usersDatabase.find(u => u.email.toLowerCase() === currentEmail.trim().toLowerCase());
    if (!user) {
      return res.status(404).json({ success: false, message: "User profile context not found." });
    }

    // Update username if a new string value is sent
    if (newUsername && newUsername.trim() !== "") {
      user.username = newUsername.trim();
    }

    // Encrypt and update password if a new string value is sent
    if (newPassword && newPassword.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      user.passwordHash = await bcrypt.hash(newPassword, salt); // Fixed: changed 'password' to 'newPassword'
    }

    console.log(`Secure profile updated for target: ${user.email}`);
    return res.status(200).json({ 
      success: true, 
      message: "Profile updated completely.", 
      username: user.username 
    });

  } catch (error) {
    console.error("Profile Modification Error:", error.message);
    return res.status(500).json({ success: false, message: "Internal server profile update configuration error." });
  }
});

function searchResearchVault(userQuery) {
  try {
    const vaultPath = path.join(__dirname, 'sickle_cell_research_vault.txt');
    if (!fs.existsSync(vaultPath)) return "";

    const rawText = fs.readFileSync(vaultPath, 'utf-8');
    const lines = rawText.split('\n');
    
    const matchedLines = lines.filter(line => 
      userQuery.toLowerCase().split(' ').some(word => word.length > 4 && line.toLowerCase().includes(word))
    );

    return matchedLines.slice(0, 10).join('\n').substring(0, 2000);
  } catch (err) {
    return "";
  }
}

app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;
  console.log(`Processing AI Request for query: "${userMessage}"`);

  const researchContext = searchResearchVault(userMessage);

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile", 
      messages: [
        { 
          role: "system", 
          content: `You are a professional, compassionate medical assistant inside the SICKLE Care app. 
          Your primary job is to translate complex medical research into simple, everyday language that a patient or child can easily understand.
          
          STRICT RULES:
          1. Break down advanced terms (e.g., instead of just saying 'vaso-occlusive crisis', explain that it means 'blood cells getting stuck in small vessels and causing pain').
          2. Keep sentences short, comforting, and clear.
          3. Use bullet points if listing symptoms or care steps so it is highly readable.
          4. Use the following verified research context to build your answers accurately: ${researchContext}` 
        },
        { role: "user", content: userMessage }
      ],
      temperature: 0.3 
    });

    let aiReply = "";
    if (response && response.choices && response.choices[0] && response.choices[0].message) {
      aiReply = response.choices[0].message.content;
    } else {
      aiReply = "I am processing that information, but I ran into a parsing layout issue.";
    }

    return res.status(200).json({ reply: aiReply });

  } catch (error) {
    console.error(" Live Cloud AI Exception Error:", error.message);
    return res.status(200).json({ reply: `Cloud AI Connection error: ${error.message}. Please double-check that your private key string is typed correctly inside your .env file layout layer.` });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SICKLE Secure Backend running on port ${PORT}`));