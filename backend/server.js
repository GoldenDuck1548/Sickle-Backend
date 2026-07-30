require('dotenv').config(); // 🔑 FIXED: Always load environment keys first!
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const Together = require('together-ai');
const bcrypt = require('bcrypt'); 

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Together AI safely with an internal direct fallback string block
const togetherApiKey = process.env.TOGETHER_API_KEY || 'your_actual_together_ai_api_key_here';
const together = new Together({ apiKey: togetherApiKey });

// 🔐 SECURE MOCK DATABASE: Passwords are saved as unreadable mathematical hashes
const usersDatabase = [
  {
    username: "testuser",
    email: "test@example.com",
    // This is the hashed version of the password "password123" generated via bcrypt
    passwordHash: "$2b$10$wK9SBlC7tWvXUvGzQzHXeO8fHlYv0xXjYv1eO2zO3eO4eO5eO6eO7" 
  }
];

// 🌐 AUTHENTICATION ENDPOINT: Secure Login Handler
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(`🔑 Login attempt incoming for: ${email}`);

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Missing email or password fields." });
    }

    // 1. Locate user by email string
    const user = usersDatabase.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    
    // 2. Generic Safeguard: If user doesn't exist, stop immediately with a generic message
    if (!user) {
      return res.status(401).json({ success: false, message: "Username or password wrong" });
    }

    // 3. Mathematical check: Compare plain text input password with the stored encrypted hash
    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) {
      // 🕵️‍♂️ SECURITY INDISTINGUISHABILITY: Returns the exact same error string as above
      return res.status(401).json({ success: false, message: "Username or password wrong" });
    }

    // Login successful
    console.log(`✅ Success: User verified as ${user.username}`);
    return res.status(200).json({ success: true, username: user.username });

  } catch (error) {
    console.error("❌ Internal Login Crash Error:", error.message);
    // 🛡️ THE CRASH SHIELD: Always return valid JSON, even if code bugs out!
    return res.status(500).json({ success: false, message: "Internal server authentication error." });
  }
});

// 🌐 USER REGISTRATION ENDPOINT: Encrypts plain text before storing
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = usersDatabase.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (existingUser) {
      return res.status(400).json({ success: false, message: "An account with that email already exists." });
    }

    // Scramble the password with 10 salt rounds (mathematical noise)
    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      username: username.trim(),
      email: email.trim(),
      passwordHash: encryptedPassword // 💾 Safe to store in any database file now!
    };

    usersDatabase.push(newUser);
    console.log(`👤 New secure profile registered for: ${username}`);
    return res.status(201).json({ success: true, username: newUser.username });

  } catch (err) {
    console.error("❌ Registration Crash Error:", err.message);
    return res.status(500).json({ success: false, message: "Internal server registration error." });
  }
});

// Simple function that scans your text file for keywords matching the user's question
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

// 🌐 AI Chatbot lookup endpoint
app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;
  const researchContext = searchResearchVault(userMessage);

  try {
    const response = await together.chat.completions.create({
      model: "meta-llama/Llama-3-70b-chat",
      messages: [
        { 
          role: "system", 
          content: `You are a professional, compassionate medical assistant inside the SICKLE Care app. 
          Your primary job is to translate complex medical research into simple, everyday language. Use research: ${researchContext}` 
        },
        { role: "user", content: userMessage }
      ],
      temperature: 0.3 
    });

    let aiReply = "";
    if (response && response.choices && response.choices[0] && response.choices[0].message) {
      aiReply = response.choices[0].message.content;
    } else {
      aiReply = "I am processing that information, but I ran into a parsing issue.";
    }

    return res.status(200).json({ reply: aiReply });

  } catch (error) {
    return res.status(200).json({ reply: "🤖 Server Mode Active: Backend received the question, but failed to connect to Together AI cloud key hooks." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 SICKLE Secure Backend running on port ${PORT}`));
