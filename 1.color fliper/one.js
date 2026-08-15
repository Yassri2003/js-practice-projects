const colorValue = document.querySelector("#color-value");
const btn = document.querySelector("#btn");
console.log(btn);

btn.addEventListener("click",function(){
    console.log("button was clocked");
    const randomColor = getRandomColor();
    document.body.style.backgroundColor = randomColor;
    colorValue.textContent = randomColor;
});

function getRandomColor(){
    const hexvalues="0123456789abcdef";
    let color="#";
    for(let i=0;i<6;i++){
        color+= hexvalues[Math.floor(Math.random()*hexvalues.length)];
    
    }
    return color;
}