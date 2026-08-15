const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

console.log(tabBtns);

tabBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    
    tabBtns.forEach(function (b) {
      b.classList.remove("active-btn");
    });
    tabContents.forEach(function (c) {
      c.classList.remove("active-content");
    });

   
    btn.classList.add("active-btn");

    
    const target = btn.dataset.target;
    const targetContent = document.querySelector(`#${target}`);
    targetContent.classList.add("active-content");
  });
});