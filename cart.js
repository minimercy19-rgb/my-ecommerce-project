// Get cart from local storage or create an empty one
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ✅ Add Item to Cart
function addToCart(name, price) {
    const product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

// ✅ Display Cart Items (for cart.html)
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
          <tr>
            <td>${item.name}</td>
            <td>KSh ${item.price}</td>
            <td>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </td>
            <td>KSh ${itemTotal}</td>
            <td><button onclick="removeItem(${index})">Remove</button></td>
          </tr>
        `;
    });

    totalElement.innerText = "Total: KSh " + total;
}

// ✅ Change Quantity
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// ✅ Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// ✅ Clear Cart (for checkout success)
function clearCart() {
    localStorage.removeItem("cart");
}
