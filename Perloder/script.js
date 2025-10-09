document.addEventListener("DOMContentLoaded", function() {
  const preloader = document.getElementById("preloader");
  const mainContent = document.getElementById("main-content");

  // Simulated loading delay (2 sec)
  setTimeout(() => {
    preloader.classList.add("hidden");
    document.body.classList.remove("loading");
    mainContent.style.display = "block";
  }, 2000);
});
