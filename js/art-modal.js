export function initArtModal() {
  const modal = document.getElementById("artModal");
  const video = document.getElementById("artVideo");
  const closeBtn = document.getElementById("artClose");
  if (!modal || !video || !closeBtn) return;

  document.querySelectorAll("[data-art]").forEach((btn) => {
    btn.addEventListener("click", () => modal.showModal());
  });
  closeBtn.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => video.pause());
}