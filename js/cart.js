// ===============================
// MARHABA CHICKEN CART V2
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const subtotal = document.getElementById("subtotal");
const grandTotal = document.getElementById("grandTotal");
const clearCartBtn = document.getElementById("clearCart");

const DELIVERY = 200;

// ===============================
// SAVE CART
// ===============================

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ===============================
// DISPLAY CART
// ===============================

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <h2 style="text-align:center;color:#999;">
                Your Cart is Empty 🛒
            </h2>
        `;

        subtotal.innerText = "Rs.0";
        grandTotal.innerText = "Rs.0";

        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        let price = parseInt(item.price.replace(/\D/g, ""));

        let quantity = item.quantity || 1;

        total += price * quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div>

                <h3>${item.name}</h3>

                <p>${item.price}</p>

                <div class="quantity">

                    <button onclick="decreaseQuantity(${index})">-</button>

                    <span>${quantity}</span>

                    <button onclick="increaseQuantity(${index})">+</button>

                </div>

            </div>

            <button class="remove-btn"
            onclick="removeItem(${index})">

                Remove

            </button>

        </div>

        `;

    });

    subtotal.innerText = "Rs." + total;

    grandTotal.innerText = "Rs." + (total + DELIVERY);

}

// ===============================
// INCREASE
// ===============================

function increaseQuantity(index) {

    cart[index].quantity = (cart[index].quantity || 1) + 1;

    saveCart();

    displayCart();

}

// ===============================
// DECREASE
// ===============================

function decreaseQuantity(index) {

    if ((cart[index].quantity || 1) > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    saveCart();

    displayCart();

}

// ===============================
// REMOVE
// ===============================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}

// ===============================
// CLEAR CART
// ===============================

if (clearCartBtn) {

    clearCartBtn.addEventListener("click", () => {

        if (confirm("Clear all items?")) {

            cart = [];

            saveCart();

            displayCart();

        }

    });

}

// ===============================
// START
// ===============================

displayCart();