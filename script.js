const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeMenu = document.getElementById("close-menu");
const overlay = document.getElementById("overlay");

// Abrir menu
if (menuBtn && sideMenu && overlay) {
  menuBtn.addEventListener("click", () => {
    sideMenu.classList.add("active");
    overlay.classList.add("active");
  });
}

// Fechar com botão ❌
if (closeMenu) {
  closeMenu.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
  });
}

// Fechar clicando fora
if (overlay) {
  overlay.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
  });
}

// Tema claro/escuro
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const icon = themeToggle.querySelector("i");
    if (document.body.classList.contains("dark")) {
      icon.classList.replace("fa-moon", "fa-sun");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
    }
  });
}

// Carrinho
const cartCount = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

addButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const product = e.target.closest(".product");
    const name = product.querySelector("h4").textContent;
    const price = parseFloat(product.querySelector("p").textContent.replace("R$", "").replace(",", "."));
    
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  });
});

function updateCartCount() {
  if (!cartCount) return;
  let totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCount.textContent = totalQty;
}
