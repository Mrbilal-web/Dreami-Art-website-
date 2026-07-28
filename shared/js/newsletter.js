// ============================
// Footer Newsletter Subscription
// ============================
(() => {
  const formNews = document.getElementById("newsletterForm");
  const msg = document.getElementById("subscribeMsg");

  if (!formNews || !msg) return;

  // Fade animation
  const style = document.createElement("style");
  style.textContent = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}`;
  document.head.appendChild(style);

  formNews.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "✅ Subscribed Successfully!";
    msg.style.display = "block";
    msg.style.animation = "fadeIn 0.8s ease";

    setTimeout(() => {
      msg.style.display = "none";
    }, 4000);

    formNews.reset();
  });
})();
