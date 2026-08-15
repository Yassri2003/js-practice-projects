const paragraphs = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
];

const numInput = document.querySelector("#num-input");
const generateBtn = document.querySelector("#generate-btn");
const result = document.querySelector("#result");

generateBtn.addEventListener("click", function () {
  const numParagraphs = parseInt(numInput.value);

  result.innerHTML = "";

  for (let i = 0; i < numParagraphs; i++) {
    const p = document.createElement("p");
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    p.textContent = paragraphs[randomIndex];
    result.appendChild(p);
  }
});