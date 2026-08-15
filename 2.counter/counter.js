let count =0;
const countDisplay=document.querySelector("#count");
const decrease=document.querySelector("#decrease");
const reset=document.querySelector("#reset");
const increase=document.querySelector("#increase");

console.log(count);
console.log(reset);



increase.addEventListener("click",function(){
    count ++;
    countDisplay.textContent=count}); 
decrease.addEventListener("click",function(){
    if (count>0){
    count--;}
    countDisplay.textContent=count}); 
reset.addEventListener("click",function(){
    count =0;
    countDisplay.textContent=count 
});
