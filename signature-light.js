const signature = document.querySelector(".home-signature");
const artwork = signature.querySelector("img");

artwork.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;
  const { left, top } = artwork.getBoundingClientRect();
  signature.style.setProperty("--light-x", `${event.clientX - left}px`);
  signature.style.setProperty("--light-y", `${event.clientY - top}px`);
  signature.classList.add("is-lit");
});

artwork.addEventListener("pointerleave", () => {
  signature.classList.remove("is-lit");
});
