const form = document.getElementById("checkoutForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length===0){

alert("Your cart is empty!");

return;

}

let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;
let address=document.getElementById("address").value;
let note=document.getElementById("note").value;
let payment=document.getElementById("payment").value;

let message=`🍗 *Marhaba Chicken Order*%0A%0A`;

message+=`👤 Name: ${name}%0A`;
message+=`📱 Phone: ${phone}%0A`;
message+=`📍 Address: ${address}%0A`;
message+=`💳 Payment: ${payment}%0A`;
message+=`📝 Note: ${note}%0A%0A`;

message+=`🛒 *Items:*%0A`;

let total=0;

cart.forEach(item=>{

let qty=item.quantity||1;
let price=parseInt(item.price.replace(/\D/g,""));

total+=qty*price;

message+=`• ${item.name} x${qty} = Rs.${qty*price}%0A`;

});

message+=`%0A💰 Total: Rs.${total}`;

window.open(`https://wa.me/923044911122?text=${message}`,"_blank");

});