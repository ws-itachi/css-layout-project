document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest(".card__face--back a")) return;
    card.classList.toggle("is-flipped");
  });
});
