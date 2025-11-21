let cart = [];

function addToCart() {
  const item = {
    title: "آمار و احتمال مهندسی",
    price: 185000
  };
  cart.push(item);
  updateCartUI();
  document.getElementById("cart-modal").style.display = "block";
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function updateCartUI() {
  const container = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("cart-total");
  container.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.innerHTML = `${index + 1}. ${item.title} - ${item.price.toLocaleString()} تومان`;
    container.appendChild(div);
    total += item.price;
  });
  totalDisplay.textContent = `مجموع: ${total.toLocaleString()} تومان`;
}
