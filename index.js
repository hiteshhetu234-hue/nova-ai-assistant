import dotenv from "dotenv";
import fetch from "node-fetch";
import readline from "readline";

dotenv.config();

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID; // optional

// --------- BASIC CLI INPUT (ENTRY) ----------
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("NOVA AI started. Type your message.\n");

rl.on("line", async (input) => {
  if (!input.trim()) return;

  const emotion = await detectEmotion(input);
  const reply = generateResponse(input, emotion);

  console.log(`\nNOVA (${emotion}): ${reply}\n`);

  // Optional voice output
  if (ELEVENLABS_API_KEY && VOICE_ID) {
    await speak(reply);
  }
});

// --------- EMOTION DETECTION ----------
async function detectEmotion(text) {
  // simple placeholder logic (replace with LLM later)
  const lowered = text.toLowerCase();

  if (lowered.includes("stress") || lowered.includes("overwhelmed")) return "stressed";
  if (lowered.includes("sad") || lowered.includes("down")) return "sad";
  if (lowered.includes("angry")) return "angry";
  if (lowered.includes("anxious") || lowered.includes("worried")) return "anxious";

  return "neutral";
}

// --------- RESPONSE GENERATOR ----------
function generateResponse(text, emotion) {
  switch (emotion) {
    case "sad":
      return "I hear you. That sounds really heavy. Do you want to talk more about it?";
    case "stressed":
      return "It sounds like a lot is going on. We can slow this down if you want.";
    case "anxious":
      return "That feeling can be unsettling. I’m here with you. What’s worrying you most?";
    case "angry":
      return "That frustration makes sense. Want to tell me what triggered it?";
    default:
      return "I’m listening. What’s on your mind?";
  }
}

// --------- ELEVENLABS VOICE OUTPUT ----------
async function speak(text) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`;

  await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": ELEVENLABS_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text,
      model_id: "eleven_monolingual_v1",
      voice_settings: {
        stability: 0.6,
        similarity_boost: 0.5,
      },
    }),
  });
}
