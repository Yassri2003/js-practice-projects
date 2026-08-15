const track = document.querySelector("#slide-track");
const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const totalSlides = 4;
let currentSlide = 0;

function updateSlidePosition() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

nextBtn.addEventListener("click", function () {
  currentSlide++;
  if (currentSlide >= totalSlides) {
    currentSlide = 0;
  }
  updateSlidePosition();
});

prevBtn.addEventListener("click", function () {
  currentSlide--;
  if (currentSlide < 0) {
    currentSlide = totalSlides - 1;
  }
  updateSlidePosition();
});