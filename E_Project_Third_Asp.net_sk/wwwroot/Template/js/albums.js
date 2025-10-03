

  document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".tab-btn");
  const cards = document.querySelectorAll(".music-cards");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Active button switch
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Active card switch
      const target = btn.getAttribute("data-target");
      cards.forEach((c) => {
        c.classList.remove("active");
        if (c.classList.contains(target)) {
          c.classList.add("active");
        }
      });
    });
  });
});


