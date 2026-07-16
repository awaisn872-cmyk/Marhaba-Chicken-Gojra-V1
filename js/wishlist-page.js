let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const container = document.getElementById("cartItems");

if(wishlist.length===0){

container.innerHTML="<h2>No Items In Wishlist ❤️</h2>";

}

wishlist.forEach((item,index)=>{

container.innerHTML+=`

<div class="cart-item">

<img src="${item.image}">

<div>

<h3>${item.name}</h3>

<p>${item.price}</p>

</div>

<button onclick="removeWish(${index})">

Remove

</button>

</div>

`;

});

function removeWish(index){

wishlist.splice(index,1);

localStorage.setItem("wishlist",JSON.stringify(wishlist));

location.reload();

}