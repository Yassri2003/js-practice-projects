const togglebtn=document.querySelector("#toggle-btn");
const link=document.querySelector("#nav-links");
console.log(link);

togglebtn.addEventListener("click",function(){
    link.classList.toggle("show-links");
});