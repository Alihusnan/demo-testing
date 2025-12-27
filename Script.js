document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("video-modal");
  const playerContainer = document.getElementById("vimeo-player-container");
  const closeBtn = modal.querySelector(".close");

  // Add click event to all play buttons
  document.querySelectorAll(".play-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      const videoItem = btn.closest(".video-item");
      const vimeoId = videoItem.dataset.video; // store Vimeo ID here
      // Open modal
      modal.style.display = "flex";

      // Inject Vimeo iframe with autoplay
      playerContainer.innerHTML = `
        <iframe 
          src="https://player.vimeo.com/video/${vimeoId}?autoplay=1&muted=0" 
          width="100%" 
          height="480" 
          frameborder="0" 
          allow="autoplay; fullscreen" 
          allowfullscreen>
        </iframe>`;
    });
  });

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    playerContainer.innerHTML = ""; // remove iframe
  });

  // Optional: click outside to close
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      playerContainer.innerHTML = "";
    }
  });
});
