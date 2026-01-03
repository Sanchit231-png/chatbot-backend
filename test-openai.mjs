// test-openai.mjs
import fetch from 'node-fetch';

async function testChatbot() {
  try {
    const res = await fetch("http://127.0.0.1:5001/your-project-id/us-central1/chatbot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Hello, chatbot!" })
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("❌ Error response:", text);
      return;
    }

    const data = await res.json();
    console.log("✅ Bot says:", data.reply);
  } catch (error) {
    console.error("❗ Request failed:", error.message);
  }
}

testChatbot();
