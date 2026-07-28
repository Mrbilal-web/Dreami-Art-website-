document.addEventListener("DOMContentLoaded", function() {
  const preloader = document.getElementById("preloader");
  const mainContent = document.getElementById("main-content");

  // Simulated loading delay (2 sec)
  setTimeout(() => {
    // The page must become usable even if one of these elements is missing,
    // otherwise the body keeps the "loading" class and stays blank.
    if (preloader) {
      preloader.classList.add("hidden");
    } else {
      console.warn("[DreamiArt] Missing #preloader; nothing to hide.");
    }

    document.body.classList.remove("loading");

    if (mainContent) {
      mainContent.style.display = "block";
    } else {
      console.error("[DreamiArt] Missing #main-content; page content cannot be shown.");
    }
  }, 2000);
});
