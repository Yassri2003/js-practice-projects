const questions = [
  {
    title: "What is Lorem Ipsum?",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    title: "Where can I get some?",
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
  },
  {
    title: "Why do we use it?",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
];

const questionsConainer =document.querySelector("#questions");

questions.forEach(function(question){
    const div =document.createElement("div");
    div.classList.add("question");
    
    div.addEventListener("click",function(){
    div.classList.toggle("show-text");
});

    div.innerHTML=`
    <div class="question-title">
        <h4>${question.title}</h4>
        <span class="icon">+</span>
    </div>
    <div class="question-text">
        <p>${question.text}</p>
    </div>`;

    questionsConainer.appendChild(div);

});

