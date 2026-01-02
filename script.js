/* ===============================
   EMAILJS INITIALIZATION
================================ */
(function () {
  emailjs.init("YOUR_PUBLIC_KEY"); // <-- replace
})();

/* ===============================
   CONTACT FORM
================================ */
const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusText.textContent = "Sending...";
  statusText.style.color = "gray";
  sendBtn.disabled = true;

  emailjs
    .sendForm(
      "YOUR_SERVICE_ID",   // <-- replace
      "YOUR_TEMPLATE_ID",  // <-- replace
      this
    )
    .then(
      () => {
        statusText.textContent = "✅ Message sent successfully!";
        statusText.style.color = "green";
        form.reset();
        sendBtn.disabled = false;
      },
      (error) => {
        statusText.textContent = "❌ Failed to send message. Try again.";
        statusText.style.color = "red";
        sendBtn.disabled = false;
        console.error(error);
      }
    );
});

/* ===============================
   DARK MODE TOGGLE
================================ */
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("themeToggle");
  const body = document.body;

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    toggleBtn.textContent = body.classList.contains("dark")
      ? "☀️"
      : "🌙";
  });
});
