let total = 0;

function addToCart(item, price) {
    let cart = document.getElementById("cart");

    let listItem = document.createElement("li");
    listItem.innerText = item + " - ₹" + price;

    cart.appendChild(listItem);

    total += price;
    document.getElementById("total").innerText = total;
}
