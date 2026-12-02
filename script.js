const cartCount = document.querySelector("#cart-count");
const addButtons = document.querySelectorAll(".add-button");

let cartItems = 0;

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;

    const itemName = button.dataset.name;
    alert(`${itemName} has been added to your cart!`);
  });
});