const path = require("path");
const express = require("express");
const cors = require("cors");
const { db } = require("./firebase");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Realtime Database keys cannot contain '.'
function encodeEmailKey(email) {
  return email.trim().toLowerCase().replace(/\./g, ",");
}

app.post("/api/waitlist", async (req, res) => {
  try {
    const rawEmail = req.body?.email || "";
    const source = req.body?.source || "website";
    const normalizedEmail = rawEmail.trim().toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const emailKey = encodeEmailKey(normalizedEmail);
    const entryRef = db.ref(`afrikreate/waitlist/${emailKey}`);
    const snapshot = await entryRef.get();

    if (snapshot.exists()) {
      return res.status(200).json({
        message: "You're already on the Afrikreate waitlist!",
        alreadyRegistered: true,
      });
    }

    await entryRef.set({
      email: normalizedEmail,
      source,
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({
      message: "You're on the list! We'll reach out when Afrikreate launches.",
      alreadyRegistered: false,
    });
  } catch (error) {
    console.error("Error saving waitlist signup:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
