// Smooth scrolling, add-to-cart preview, or animations
console.log("Modern E-commerce Template Loaded");


let cart = [];
// Add to Cart Function
function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);
    if(existing){
        existing.qty += 1;
    } else {
        cart.push({name: name, price: price, qty:1});
    }
    alert(name + " added to cart!");
    updateCartTable();
}
// Update Cart Table
function updateCartTable() {
    let tableBody = document.querySelector("#cart-table tbody");
    if(!tableBody) return; // Skip if cart page not loaded
    tableBody.innerHTML = "";
    let total = 0;
    cart.forEach((item, index)=>{
        let row = `<tr>
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td>${item.qty}</td>
            <td>$${(item.price*item.qty).toFixed(2)}</td>
            <td><button onclick="removeItem(${index})">Remove</button></td>
        </tr>`;
        tableBody.innerHTML += row;
        total += item.price * item.qty;
    });
    document.getElementById("cart-total").innerText = "Total: $" + total.toFixed(2);
}
// Remove Item from Cart
function removeItem(index){
    cart.splice(index,1);
    updateCartTable();
}
// Checkout Form
let checkoutForm = document.getElementById("checkout-form");
if(checkoutForm){
    checkoutForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Order placed successfully!");
        cart = [];
        updateCartTable();
        checkoutForm.reset();
    });
}
console.log("E-commerce Template Loaded");

