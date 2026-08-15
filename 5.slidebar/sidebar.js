const openbtn=document.querySelector("#open-btn");
const closebtn=document.querySelector("#close-btn");
const sideb=document.querySelector("#sidebar");

console.log(openbtn);

openbtn.addEventListener("click",function(){
    sideb.classList.toggle("show-sidebar")
});
closebtn.addEventListener("click",function(){
    sideb.classList.toggle("show-sidebar")
});