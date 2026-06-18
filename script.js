const cart = new Map();

const formatter = new Intl.NumberFormat("fa-IR");
const cartDrawer = document.querySelector(".cart-drawer");
const cartItems = document.querySelector("[data-cart-items]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const customOrderForm = document.querySelector("#customOrderForm");
const formNote = document.querySelector("#formNote");

const storePhone = "989120000000";

function toPersianPrice(value) {
  return `${formatter.format(value)} تومان`;
}

function getCartTotals() {
  return [...cart.values()].reduce(
    (summary, item) => {
      summary.count += item.quantity;
      summary.total += item.price * item.quantity;
      return summary;
    },
    { count: 0, total: 0 },
  );
}

function renderCart() {
  const { count, total } = getCartTotals();
  cartCount.textContent = formatter.format(count);
  cartTotal.textContent = toPersianPrice(total);

  if (cart.size === 0) {
    cartItems.innerHTML = '<p class="empty-cart">سبد خرید شما خالی است.</p>';
    return;
  }

  cartItems.innerHTML = [...cart.values()]
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-item-title">
            <strong>${item.name}</strong>
            <span>${toPersianPrice(item.price * item.quantity)}</span>
          </div>
          <div class="cart-item-actions">
            <span>${toPersianPrice(item.price)}</span>
            <div class="quantity-control" aria-label="تعداد ${item.name}">
              <button type="button" data-change-quantity="${item.name}" data-direction="-1">-</button>
              <span>${formatter.format(item.quantity)}</span>
              <button type="button" data-change-quantity="${item.name}" data-direction="1">+</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function addToCart(name, price) {
  const existingItem = cart.get(name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.set(name, { name, price: Number(price), quantity: 1 });
  }

  renderCart();
  openCart();
}

function changeQuantity(name, direction) {
  const item = cart.get(name);
  if (!item) return;

  item.quantity += Number(direction);

  if (item.quantity <= 0) {
    cart.delete(name);
  }

  renderCart();
}

function createCartMessage() {
  if (cart.size === 0) {
    return "سلام nooran candles، برای راهنمایی خرید شمع و گیفت پیام می دهم.";
  }

  const lines = [...cart.values()].map(
    (item) =>
      `- ${item.name} | تعداد: ${formatter.format(item.quantity)} | مبلغ: ${toPersianPrice(
        item.price * item.quantity,
      )}`,
  );
  const { total } = getCartTotals();

  return [
    "سلام nooran candles، می خواهم این سفارش را ثبت کنم:",
    ...lines,
    `مجموع: ${toPersianPrice(total)}`,
  ].join("\n");
}

function openMessage(message) {
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${storePhone}?text=${encodedMessage}`, "_blank", "noreferrer");
}

document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.name, button.dataset.price);
  });
});

document.querySelectorAll("[data-open-cart]").forEach((button) => {
  button.addEventListener("click", openCart);
});

document.querySelector("[data-close-cart]").addEventListener("click", closeCart);

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    closeCart();
  }
});

cartItems.addEventListener("click", (event) => {
  const control = event.target.closest("[data-change-quantity]");
  if (!control) return;

  changeQuantity(control.dataset.changeQuantity, control.dataset.direction);
});

document.querySelector("[data-checkout]").addEventListener("click", () => {
  openMessage(createCartMessage());
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

customOrderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(customOrderForm);
  const message = [
    "سلام nooran candles، برای سفارش اختصاصی پیام می دهم:",
    `نام: ${formData.get("name")}`,
    `مناسبت: ${formData.get("occasion")}`,
    `تعداد تقریبی: ${formatter.format(Number(formData.get("quantity")))}`,
    `توضیحات: ${formData.get("details") || "ثبت نشده"}`,
  ].join("\n");

  formNote.textContent = "پیام سفارش آماده شد و در پنجره پیام رسان باز می شود.";
  openMessage(message);
});

renderCart();
