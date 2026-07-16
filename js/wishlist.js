// ===============================
// WISHLIST PAGE
// ===============================

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("wishlistContainer");

// ===============================
// DISPLAY WISHLIST
// ===============================

function displayWishlist() {

    if (!container) return;

    if (wishlist.length === 0) {

        container.innerHTML = `
            <h2 style="text-align:center;color:#999;">
                 Your Wishlist is Empty
            </h2>
        `;

        return;
    }

    container.classList.add("wishlist-container");

    container.innerHTML = "";

    wishlist.forEach((item, index) => {

        container.innerHTML += `

        <div class="wishlist-card">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <h4>${item.price}</h4>

            <button class="move-cart"
                onclick="moveToCart(${index})">

                🛒 Move To Cart

            </button>

            <button class="remove"
                onclick="removeWishlist(${index})">

                Remove

            </button>

        </div>

        `;

    });

}

// ===============================
// REMOVE ITEM
// ===============================

function removeWishlist(index) {

    wishlist.splice(index, 1);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();

}

// ===============================
// MOVE TO CART
// ===============================

function moveToCart(index) {

    const item = wishlist[index];

    const existing = cart.find(food => food.name === item.name);

    if (existing) {

        existing.quantity = (existing.quantity || 1) + 1;

    } else {

        item.quantity = 1;

        cart.push(item);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    wishlist.splice(index, 1);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    alert(item.name + " moved to cart.");

    displayWishlist();

}

// ===============================
// START
// ===============================

displayWishlist();