const progress = document.querySelector(".read-progress");
function updateProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = "scaleX(" + (maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0) + ")";
}
window.addEventListener("scroll", updateProgress, {passive:true});
window.addEventListener("resize", updateProgress);
updateProgress();

const viewer = document.querySelector("#result-viewer");
const fullImage = viewer.querySelector("img");
let openedBy;
for (const button of document.querySelectorAll(".zoom")) {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    fullImage.src = image.currentSrc || image.src;
    fullImage.alt = image.alt;
    viewer.querySelector("p").textContent = button.closest("figure").querySelector("figcaption").textContent;
    openedBy = button;
    viewer.showModal();
  });
}
viewer.querySelector(".close").addEventListener("click", () => viewer.close());
viewer.addEventListener("close", () => openedBy?.focus());
