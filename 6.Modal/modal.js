const openbtn = document.querySelector("#open-btn");
const closebtn= document.querySelector("#close-btn");
const modal =document.querySelector("#modal-overlay");
console.log(openbtn);

openbtn.addEventListener("click",function(){
    modal.classList.add("show-modal")
});

closebtn.addEventListener("click",function(){
    modal.classList.remove("show-modal")
});
modal.addEventListener("click",function(e){
    if(e.target===modal){
    modal.classList.remove("show-modal");}
});