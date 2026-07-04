// server.js
// Sender/Receiver message-sharing app using a 2-digit code
// Run: node server.js  (after npm install)

const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory storage: { "07": { message: "...", createdAt: ..., timer: ... }, ... }
// NOTE: This resets if the server restarts. For a class project this is fine.
const messages = {};

// How long a message stays available before auto-deleting (in milliseconds)
const MESSAGE_LIFETIME_MS = 2.5 * 60 * 1000; // 2.5 minutes

// Generate a random 2-digit code (00-99) that isn't already in use
function generateCode() {
  const usedCodes = Object.keys(messages);
  if (usedCodes.length >= 100) {
    return null; // all codes are taken
  }
  let code;
  do {
    code = String(Math.floor(Math.random() * 100)).padStart(2, "0");
  } while (messages[code]);
  return code;
}

// SENDER: POST /api/send  { message: "hello" }  -> { code: "07" }
app.post("/api/send", (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({ error: "Message cannot be empty." });
  }

  const code = generateCode();
  if (!code) {
    return res.status(503).json({ error: "All codes are currently in use. Try again shortly." });
  }

  messages[code] = { message: message.trim(), createdAt: Date.now() };

  // Auto-delete this message after MESSAGE_LIFETIME_MS
  setTimeout(() => {
    delete messages[code];
  }, MESSAGE_LIFETIME_MS);

  res.json({ code });
});

// RECEIVER: GET /api/receive/:code  -> { message: "hello" }
// Message stays saved and can be read multiple times using the same code.
app.get("/api/receive/:code", (req, res) => {
  const code = req.params.code.trim();
  const entry = messages[code];

  if (!entry) {
    return res.status(404).json({ error: "No message found for this code." });
  }

  res.json({ message: entry.message });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
