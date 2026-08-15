const reviews =[
    {
        name:"Susan Smith",
        job:"Web Developer",
        text:"Great course,learned a lot about DOM manipulation",
    },
    {
        name:"Anna",
        job:"UI Designer",
        text:"I really enjoyed the practical"
    },
    {
        name:"Peter",
        job:"Software Engineer",
        text:"the step by step",
    },
    
];
const name =document.querySelector("#name");
const job =document.querySelector("#job");
const text= document.querySelector("#text");
const prev= document.querySelector("#prev");
const next= document.querySelector("#next");
const surprise= document.querySelector("#surprise");

console.log(name);
let currentItem=0;

function showReview(index){
    const item= reviews[index];
    name.textContent=item.name;
    job.textContent=item.job;
    text.textContent=item.text;
}
showReview(currentItem);

next.addEventListener("click",function(){
    currentItem++;
    if (currentItem>=reviews.length){
        currentItem=0;
    }
    showReview(currentItem);
});
prev.addEventListener("click",function(){
    currentItem--;
    if (currentItem<0){
        currentItem=reviews.length-1;
    }
    showReview(currentItem);
});

surprise.addEventListener("click",function (){
    let randomNumber = Math.floor(Math.random()*reviews.length)
    currentItem=randomNumber;
    showReview(currentItem);
});