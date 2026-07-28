

// header complete

// Floting chat complete
















































// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll(".service-card, .step, .price-card");

window.addEventListener("scroll", () => {
  const triggerHeight = window.innerHeight * 0.85;
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerHeight) {
      el.classList.add("show");
    }
  });
});

// ===== Button Ripple Hover Effect =====
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty("--xPos", `${x}px`);
    btn.style.setProperty("--yPos", `${y}px`);
  });
});



























// footer section start

// footer section end 