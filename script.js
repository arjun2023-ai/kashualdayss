// 2. MENU OPEN/CLOSE (Left Side)
function openNav() {
  var width = window.innerWidth < 768 ? "100%" : "400px";
  document.getElementById("myNav").style.width = width;
}
function closeNav() {
  document.getElementById("myNav").style.width = "0%";
}

// 3. CART OPEN/CLOSE (Right Side)
function openCart() {
  var width = window.innerWidth < 768 ? "100%" : "400px";
  document.getElementById("myCart").style.width = width;
}
function closeCart() {
  document.getElementById("myCart").style.width = "0%";
}

// 4. ACCORDION (SUB-MENUS)
var acc = document.getElementsByClassName("accordion");
for (var i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

// 5. ADD TO CART LOGIC
let cartCount = 0;
let cartTotal = 0;

function addToCart(itemName, price) {
  cartCount++;
  cartTotal += price;

  // Update Badge
  document
    .querySelectorAll("#cart-count")
    .forEach((el) => (el.innerText = cartCount));

  // Add Item to Sidebar List
  const cartList = document.getElementById("cart-items-list");
  const newItem = document.createElement("div");
  newItem.classList.add("cart-item");
  newItem.innerHTML = `<span>${itemName}</span><span>₹ ${price}</span>`;
  cartList.appendChild(newItem);

  // Update Total Text
  document.getElementById("cart-total-price").innerText = "₹ " + cartTotal;

  // Automatically open cart to show the user
  openCart();
}
