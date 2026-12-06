(() => {
  const collection = document.querySelector(".work-grid");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  if (!collection || typeof Element.prototype.animate !== "function") return;

  let opening = null;

  collection.addEventListener("click", (event) => {
    const link = event.target.closest(".work-card > a");
    if (!link || !motion.matches || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        link.hasAttribute("target") || link.hasAttribute("download")) return;

    const image = link.querySelector(".card-image");
    if (!image) return;

    event.preventDefault();
    if (opening) return;

    const animation = image.animate(
      [
        { transform: "translateY(0) scale(1)", filter: "brightness(1)" },
        { transform: "translateY(-5px) scale(1.015)", filter: "brightness(1.13)" },
      ],
      { duration: 135, easing: "cubic-bezier(.2, .75, .3, 1)", fill: "forwards" },
    );
    const advance = () => {
      if (!opening || opening.animation !== animation || opening.navigated) return;
      opening.navigated = true;
      clearTimeout(opening.timer);
      location.assign(link.href);
    };
    opening = { animation, timer: setTimeout(advance, 190), navigated: false };
    animation.finished.then(advance, () => {});
  });

  window.addEventListener("pageshow", () => {
    if (!opening) return;
    clearTimeout(opening.timer);
    opening.animation.cancel();
    opening = null;
  });
})();
