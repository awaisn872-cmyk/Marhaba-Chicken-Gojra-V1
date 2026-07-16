// ===============================
// CART
// ===============================
console.log("MENU JS LOADED");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.parentElement;

        const item = {

            name: card.querySelector("h3").innerText,

            price: card.querySelector("h4").innerText,

            image: card.querySelector("img").src

        };

        cart.push(item);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(item.name + " Added To Cart");
    });

});


// ===============================
// SEARCH
// ===============================

const searchBox = document.getElementById("searchBox");
const searchBtn = document.getElementById("searchBtn");

function searchItems() {

    const value = searchBox.value.trim().toLowerCase();

    const sections = document.querySelectorAll(".menu-section");

    sections.forEach(section => {

        const cards = section.querySelectorAll(".menu-card");

        let visibleCards = 0;

        cards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();
            const description = card.querySelector("p").textContent.toLowerCase();

            if (
                title.includes(value) ||
                description.includes(value)
            ) {

                card.style.display = "";

                visibleCards++;

            } else {

                card.style.display = "none";

            }

        });

        // Agar kisi section mein koi item nahi mila
        if (visibleCards === 0) {
            section.style.display = "none";
        } else {
            section.style.display = "block";
        }

    });

}

if (searchBox) {
    searchBox.addEventListener("input", searchItems);
}

if (searchBtn) {
    searchBtn.addEventListener("click", searchItems);
}
// ===============================
// WISHLIST
// ===============================

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".menu-card");

        const item = {

            name: card.querySelector("h3").innerText,
            price: card.querySelector("h4").innerText,
            image: card.querySelector("img").src

        };

        const existing = wishlist.find(food => food.name === item.name);

        if (existing) {

            alert("Already in Wishlist ❤️");
            return;

        }

        wishlist.push(item);

        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        button.innerHTML = '<i class="fa-solid fa-heart"></i>';

        button.style.color = "red";

        alert(item.name + " Added To Wishlist ❤️");

    });

});
document.querySelectorAll(".wishlist-btn").forEach((button) => {

    const card = button.closest(".menu-card");

    const name = card.querySelector("h3").innerText;

    if (wishlist.find(item => item.name === name)) {

        button.innerHTML = '<i class="fa-solid fa-heart"></i>';
        button.style.color = "red";

    }

});