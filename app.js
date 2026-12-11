const products = [
    { id: 1, name: "Gomitas Ácidas", price: 1.50 },
    { id: 2, name: "Barras de Chocolate", price: 2.00 },
    { id: 3, name: "Chupetes de Fresa", price: 0.50 },
    { id: 4, name: "Caramelos de Sandia", price: 1.75 }
];

let cart = [];

const catalogEl = document.getElementById("catalog");
const cartPanelEl = document.getElementById("cart-panel");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const orderMessageEl = document.getElementById("order-message");

function renderCatalog() {
    catalogEl.innerHTML = "";
    products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
      <div>
        <h3>${product.name}</h3>
        <p class="card-price">$${product.price.toFixed(2)}</p>
      </div>
      <button type="button" class="btn-add" data-id="${product.id}">
        Agregar
      </button>
    `;
        catalogEl.appendChild(card);
    });
}

function renderCart() {
    cartItemsEl.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;

        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
      <span>${item.name} (x${item.qty}) - $${(item.price * item.qty).toFixed(2)}</span>
      <button type="button" class="btn-remove" data-index="${index}">X</button>
    `;
        cartItemsEl.appendChild(li);
    });

    cartCountEl.textContent = count;
    cartTotalEl.textContent = total.toFixed(2);
}

catalogEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".btn-add");
    if (!btn) return;

    const productId = Number(btn.dataset.id);
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    orderMessageEl.textContent = "";
    cartPanelEl.classList.remove("hidden");
    renderCart();
});

cartItemsEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".btn-remove");
    if (!btn) return;

    const index = Number(btn.dataset.index);
    cart.splice(index, 1);
    renderCart();
});

document.getElementById("btn-toggle-cart").addEventListener("click", () => {
    cartPanelEl.classList.toggle("hidden");
});

document.getElementById("btn-checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        orderMessageEl.textContent = "Agrega al menos un dulce antes de pedir.";
        return;
    }
    orderMessageEl.textContent = "¡Pedido registrado con éxito!";
    cart = [];
    renderCart();
});

renderCatalog();
renderCart();