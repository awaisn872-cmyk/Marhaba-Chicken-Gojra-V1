// ======================
// MOBILE MENU
// ======================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}

// ======================
// STICKY NAVBAR
// ======================

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>80){

header.style.background="#111";

}

else{

header.style.background="rgba(0,0,0,.75)";

}

});
// ===============================
// NAVBAR COUNTERS
// ===============================

function updateCounters() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const cartCount = document.getElementById("cartCount");
    const wishlistCount = document.getElementById("wishlistCount");

    if (cartCount) {

        let total = 0;

        cart.forEach(item => {

            total += item.quantity || 1;

        });

        cartCount.innerText = total;

    }

    if (wishlistCount) {

        wishlistCount.innerText = wishlist.length;

    }

}

updateCounters();