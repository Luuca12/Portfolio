/* ================= EMAILJS INIT ================= */
(function () {
  emailjs.init("Dv8Fl4mp4y4xA8ygz"); 
})();

const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");
const sendBtn = document.getElementById("sendBtn");

/* ================= SEND MAIL ================= */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusText.textContent = "Sending message...";
  statusText.style.color = "#3b82f6";
  sendBtn.disabled = true;

  emailjs.sendForm(
    "service_9s9p7rm",
    "template_3f3dunb",
    this
  )
  .then(() => {
    statusText.textContent = "✅ Message sent successfully!";
    statusText.style.color = "green";
    form.reset();
    sendBtn.disabled = false;
  })
  .catch((error) => {
    statusText.textContent = "❌ Failed to send message";
    statusText.style.color = "red";
    sendBtn.disabled = false;
    console.error(error);
  });
});

/* ================= DARK MODE ================= */
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});
ScrollReveal().reveal('.section', {
  distance: '40px',
  duration: 800,
  easing: 'ease-out',
  origin: 'bottom',
  interval: 120
});
