const API_BASE_URL = "https://project-8nwj.onrender.com";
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
      const response = await fetch(`${API_BASE_URL}/api/waitlist`, {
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
