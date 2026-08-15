const video = document.querySelector("#video");
const videoBtn = document.querySelector("#video-btn");

videoBtn.addEventListener("click", function () {
  if (video.paused) {
    video.play();
    videoBtn.textContent = "❚❚";
  } else {
    video.pause();
    videoBtn.textContent = "▶";
  }
});