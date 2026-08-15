const navbar = document.querySelector("#navbar");
const backTopBtn = document.querySelector("#back-top-btn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    navbar.classList.add("nav-scrolled");
    backTopBtn.classList.add("show-btn");
  } else {
    navbar.classList.remove("nav-scrolled");
    backTopBtn.classList.remove("show-btn");
  }
});

backTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});