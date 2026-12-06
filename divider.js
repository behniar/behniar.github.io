(() => {
  const divider = document.querySelector(".work-divider");
  const motion = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
  if (!divider || !motion.matches) return;

  const canvas = divider.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let center = 0;
  let targetCenter = 0;
  let bend = 0;
  let targetBend = 0;
  let frame = 0;

  function draw() {
    frame = 0;
    center += (targetCenter - center) * 0.26;
    bend += (targetBend - bend) * 0.16;

    context.clearRect(0, 0, width, height);
    const midpoint = height / 2;
    const spread = Math.max(50, Math.min(115, width * 0.13));
    const light = Math.round(63 + Math.min(Math.abs(bend) / 18, 1) * 118);
    context.strokeStyle = `rgb(${light}, ${light}, ${light + 4})`;
    context.lineWidth = 1;
    context.beginPath();
    for (let x = 0; x <= width; x += 2) {
      const distance = (x - center) / spread;
      const edge = Math.min(1, x / spread, (width - x) / spread);
      const displacement = bend * Math.exp(-(distance ** 2)) * edge;
      context.lineTo(x, midpoint + displacement);
    }
    context.lineTo(width, midpoint);
    context.stroke();

    if (Math.abs(targetBend - bend) > 0.05 || Math.abs(targetCenter - center) > 0.2) {
      frame = requestAnimationFrame(draw);
    }
  }

  function scheduleDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function resize() {
    const bounds = divider.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = Math.round(bounds.width);
    height = Math.round(bounds.height);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    targetCenter = Math.min(targetCenter, width);
    scheduleDraw();
  }

  divider.classList.add("is-drawn");
  new ResizeObserver(resize).observe(divider);
  divider.addEventListener("pointermove", (event) => {
    if (!motion.matches || event.pointerType !== "mouse") return;
    const bounds = divider.getBoundingClientRect();
    targetCenter = event.clientX - bounds.left;
    if (Math.abs(bend) < 0.1) center = targetCenter;
    const y = event.clientY - bounds.top - height / 2;
    targetBend = Math.min(18, Math.max(-18, y * 0.8 - 7));
    scheduleDraw();
  });
  divider.addEventListener("pointerleave", () => {
    targetBend = 0;
    scheduleDraw();
  });
  motion.addEventListener("change", () => {
    if (motion.matches) return;
    targetBend = bend = 0;
    scheduleDraw();
  });
})();
