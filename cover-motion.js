(() => {
  const covers = document.querySelectorAll(".card-motion");
  if (!covers.length || !("IntersectionObserver" in window)) return;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set();

  function update(video) {
    if (reducedMotion.matches || document.hidden || !visible.has(video)) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.25) visible.add(target);
      else visible.delete(target);
      update(target);
    }
  }, { threshold: 0.25 });

  for (const video of covers) {
    video.muted = true;
    video.addEventListener("playing", () => video.classList.add("is-playing"));
    observer.observe(video);
  }
  reducedMotion.addEventListener("change", () => covers.forEach(update));
  document.addEventListener("visibilitychange", () => covers.forEach(update));
})();
