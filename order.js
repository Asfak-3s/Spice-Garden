let cart = [];
let total = 0;

function addToCart(name, price) {

    cart.push({ name, price });
    total += price;

    updateCart();
}

function updateCart() {

    let list = document.getElementById("cartList");
    list.innerHTML = "";

    cart.forEach(item => {

        let li = document.createElement("li");
        li.innerText = item.name + " - Rs." + item.price;

        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function placeOrder() {

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully! Total: Rs." + total + " 🍽️");

    cart = [];
    total = 0;
    updateCart();
}