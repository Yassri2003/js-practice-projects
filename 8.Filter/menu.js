const menuItems = [
  { title: "Kiribath & Lunu Miris", category: "breakfast", price: 250, desc: "Milk rice served with spicy chili relish" },
  { title: "String Hoppers", category: "breakfast", price: 200, desc: "Steamed rice noodles with coconut sambol and curry" },
  { title: "Rice & Curry", category: "lunch", price: 400, desc: "Steamed rice with dhal, vegetable and fish curry" },
  { title: "Kottu Roti", category: "lunch", price: 450, desc: "Chopped roti stir-fried with egg, vegetables and spices" },
  { title: "Deviled Chicken", category: "dinner", price: 650, desc: "Spicy stir-fried chicken with peppers and onions" },
  { title: "Hoppers & Curry", category: "dinner", price: 350, desc: "Bowl-shaped fermented rice pancakes with curry" },
];

const menuContainer=document.querySelector("#menu-items");
const filterBtns=document.querySelector("#filter-btns");

function displayMenuItems(items) {
  menuContainer.innerHTML = "";

  items.forEach(function (item) {
    const div = document.createElement("div");
    div.classList.add("menu-item");

    div.innerHTML = `
      <div class="title">
        <h4>${item.title}</h4>
        <span>Rs. ${item.price}</span>
      </div>
      <p class="desc">${item.desc}</p>
    `;

    menuContainer.appendChild(div);
  });
}

displayMenuItems(menuItems);
filterBtns.addEventListener("click", function (e) {
  const category = e.target.dataset.category;

  if (category === "all") {
    displayMenuItems(menuItems);
  } else {
    const filteredItems = menuItems.filter(function (item) {
      return item.category === category;
    });
    displayMenuItems(filteredItems);
  }
});