const firebaseConfig = {
  apiKey: "AIzaSyDuUZ6Rej3jeyuPIU-cFwASyfA_lujDWXA",
  authDomain: "ff-tournament-a1cad.firebaseapp.com",
  databaseURL: "https://ff-tournament-a1cad-default-rtdb.firebaseio.com",
  projectId: "ff-tournament-a1cad",
  storageBucket: "ff-tournament-a1cad.firebasestorage.app",
  messagingSenderId: "997871905748",
  appId: "1:997871905748:web:0025a7975618a1cac78441",
  measurementId: "G-78PNX72RL2",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

function encodeEmailKey(email) {
  return email.trim().toLowerCase().replace(/\./g, ",");
}

const forms = document.querySelectorAll(".waitlist-form");

forms.forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const emailInput = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const statusEl = form.querySelector(".form-status");
    const email = emailInput.value.trim();
    const source = form.dataset.source || "unknown";

    if (!email) return;

    submitBtn.disabled = true;
    statusEl.textContent = "Adding you to the list...";
    statusEl.className = "form-status";

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not join the waitlist.");
      }

      statusEl.textContent = data.message;
      statusEl.classList.add("is-success");
      form.reset();
    } catch (error) {
      statusEl.textContent = error.message;
      statusEl.classList.add("is-error");
    } finally {
      submitBtn.disabled = false;
    }
  });
});
