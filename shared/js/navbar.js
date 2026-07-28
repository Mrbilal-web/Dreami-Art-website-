// ============================
// Dropdown + Mobile Menu Logic
// ============================
document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.querySelector(".dropdown");
  const hamburger = document.querySelector(".hamburger");
  const mobilePanel = document.querySelector(".mobile-panel");
  const mobileClose = document.querySelector(".mobile-close");
  const mobileCollToggle = document.querySelector(".mobile-coll-toggle");
  const mobileCollMenu = document.querySelector(".mobile-coll-menu");

  // Desktop dropdown (hover + click)
  if (dropdown) {
    dropdown.addEventListener("mouseenter", () => dropdown.classList.add("open"));
    dropdown.addEventListener("mouseleave", () => dropdown.classList.remove("open"));
    dropdown.addEventListener("click", e => {
      e.preventDefault();
      dropdown.classList.toggle("open");
    });
  }

  if (!hamburger || !mobilePanel) return;

  // Mobile menu open/close
  hamburger.addEventListener("click", () => mobilePanel.classList.add("open"));
  if (mobileClose) {
    mobileClose.addEventListener("click", () => mobilePanel.classList.remove("open"));
  }

  // Click outside mobile menu closes it
  document.addEventListener("click", e => {
    if (!mobilePanel.contains(e.target) && !hamburger.contains(e.target)) {
      mobilePanel.classList.remove("open");
    }
  });

  // Mobile collections dropdown
  if (mobileCollToggle && mobileCollMenu) {
    mobileCollToggle.addEventListener("click", () => {
      mobileCollMenu.classList.toggle("open");
    });
  }
});
