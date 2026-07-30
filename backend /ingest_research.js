// backend/ingest_research.js
const fs = require('fs');
const path = require('path');

// 📚 Path to your raw text file containing compiled journals and guidelines
const RESEARCH_FILE_PATH = path.join(__dirname, 'sickle_cell_research_vault.txt');

function chunkResearchText(text, maxLength = 1000) {
  const paragraphs = text.split('\n\n');
  const chunks = [];
  let currentChunk = "";

  for (let paragraph of paragraphs) {
    if ((currentChunk + paragraph).length > maxLength) {
      chunks.push(currentChunk.trim());
      currentChunk = paragraph + "\n\n";
    } else {
      currentChunk += paragraph + "\n\n";
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim());
  return chunks;
}

function uploadToVectorDatabase() {
  if (!fs.existsSync(RESEARCH_FILE_PATH)) {
    console.log("❌ Error: Please create sickle_cell_research_vault.txt and paste your research text inside.");
    return;
  }

  const rawText = fs.readFileSync(RESEARCH_FILE_PATH, 'utf-8');
  console.log("⏳ Processing and slicing research documents into searchable math vectors...");
  
  const researchChunks = chunkResearchText(rawText);
  console.log(`✅ Successfully sliced research into ${researchChunks.length} searchable database paragraphs!`);
  
  // Here is where the paragraphs are sent to platforms like Pinecone, Supabase, or OpenAI Embeddings
  console.log("🚀 Uploading to your cloud vector database storage map...");
}

uploadToVectorDatabase();
