let groceryItems = [];

const groceryForm = document.querySelector("#grocery-form");
const groceryInput = document.querySelector("#grocery-input");
const groceryList = document.querySelector("#grocery-list");

groceryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const value = groceryInput.value.trim();

  if (value === "") {
    return;
  }

  const newItem = {
    id: Date.now(),
    text: value,
  };

  groceryItems.push(newItem);
  groceryInput.value = "";
  displayItems();
});

function displayItems() {
  groceryList.innerHTML = "";

  groceryItems.forEach(function (item) {
    const li = document.createElement("li");
    li.classList.add("grocery-item");

    li.innerHTML = `
      <span>${item.text}</span>
      <button class="delete-btn" data-id="${item.id}">Delete</button>
    `;

    groceryList.appendChild(li);
  });
}

groceryList.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    const idToDelete = Number(e.target.dataset.id);

    groceryItems = groceryItems.filter(function (item) {
      return item.id !== idToDelete;
    });

    displayItems();
  }
});