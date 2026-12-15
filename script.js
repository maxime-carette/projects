// Apparition douce des blocs au défilement
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Vidéos et démos : chargées seulement quand on déplie, coupées quand on replie
document.querySelectorAll(".mini-list details").forEach((d) => {
  d.addEventListener("toggle", () => {
    const video = d.querySelector("video");
    if (video && !d.open) video.pause();
    const frame = d.querySelector("iframe[data-src]");
    if (!frame) return;
    frame.src = d.open ? frame.dataset.src : "about:blank";
  });
});
