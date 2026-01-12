// ===== LOAD CART =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItemsDiv = document.getElementById("cartItems");
const cartTotalH3 = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCart");
function loadCart() {
    cartItemsDiv.innerHTML = "";
    if(cart.length === 0){
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        cartTotalH3.textContent = "";
        return;
    }
    cart.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <div class="cart-info">
                <h3>${item.title}</h3>
                <p>Category: ${item.cat}</p>
                <p>Price: MK ${item.price.toLocaleString()}</p>
                <p>Quantity: 
                    <button class="dec" data-id="${item.id}">-</button>
                    <span>${item.qty}</span>
                    <button class="inc" data-id="${item.id}">+</button>
                </p>
                <button class="remove" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItemsDiv.appendChild(div);
    });
    cartTotalH3.textContent = "Total: MK " + cart.reduce((acc,item)=>acc + item.price *
item.qty,0).toLocaleString();
    // ADD EVENT LISTENERS
    document.querySelectorAll(".remove").forEach(btn => {
        btn.addEventListener("click", e => {
            removeItem(Number(e.target.dataset.id));
        });
    });
    document.querySelectorAll(".inc").forEach(btn => {
        btn.addEventListener("click", e => {
            changeQty(Number(e.target.dataset.id), 1);
        });
    });
    document.querySelectorAll(".dec").forEach(btn => {
        btn.addEventListener("click", e => {
            changeQty(Number(e.target.dataset.id), -1);
        });
    });
}
// ===== CART FUNCTIONS =====
function removeItem(id){
    cart = cart.filter(item => item.id !== id);
    saveCart();
    loadCart();
}
function changeQty(id, delta){
    const item = cart.find(p => p.id === id);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0) removeItem(id);
    saveCart();
    loadCart();
}
function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}
// ===== CLEAR CART =====
clearCartBtn.addEventListener("click", ()=>{
    if(confirm("Are you sure you want to clear the cart?")){
        cart = [];
        saveCart();
        loadCart();
    }
});
// ===== INITIAL LOAD =====
loadCart();