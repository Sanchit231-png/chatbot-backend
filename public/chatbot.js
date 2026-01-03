/* --- very small front-end helper for the new Cloud Function --- */
import { initializeApp }            from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { firebaseConfig }            from "./firebase-config.js";

/* 1️⃣ Firebase bootstrap (anonymous auth just to reuse rules later) */
initializeApp(firebaseConfig);
signInAnonymously(getAuth());

/* 2️⃣ DOM */
const chatBox   = document.getElementById('chatbox');
const input     = document.getElementById('msg');
const sendBtn   = document.getElementById('send');
const CLOUD_FN_URL = 'http://localhost:5001/<project-id>/us-central1/chatbot';

function addLine(sender, text) {
  chatBox.value += `${sender}: ${text}\n`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

/* 3️⃣ Send handler */
async function send() {
  const msg = input.value.trim();
  if (!msg) return;
  addLine('You', msg);
  input.value = '';
  sendBtn.disabled = true;

  try {
    const response = await fetch(
      'http://127.0.0.1:5001/my-chatbot-backend-f8851/us-central1/chatbot',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      }
    );

    addLine('Bot', rsp.reply);
  } catch (e) {
    console.error(e);
    addLine('Bot', '⚠️ Network error.');
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

sendBtn.onclick            = send;
input.onkeydown = e => { if (e.key === 'Enter') send(); };
