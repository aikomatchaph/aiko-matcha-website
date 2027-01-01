
const CONTACT_EMAIL = "aikomatchaph@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/aikomatchaph/";

// Hamburger menu
document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-nav');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('open');

      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute(
        'aria-label',
        isOpen ? 'Close menu' : 'Open menu'
      );
    });
  }

  updateCartCount();

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

// Cart
function getCart() {
  try {
    const cart = JSON.parse(
      localStorage.getItem('aikoCart') || '[]'
    );

    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

function updateCartCount() {
  const cart = getCart();

  const count = cart.reduce(
    (total, item) => total + Math.max(0, Number(item.quantity) || 0),
    0
  );

  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = count;
  });
}

// Inquiry form
document.querySelectorAll('[data-inquiry-form]').forEach(form => {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const data = new FormData(form);

    const subject = encodeURIComponent(
      'AIKŌ Matcha inquiry — ' +
      (data.get('product') || 'General')
    );

    const body = encodeURIComponent(
      `Name: ${data.get('name')}
Email: ${data.get('email')}
Product: ${data.get('product') || 'General'}
Quantity: ${data.get('quantity') || 'Not specified'}
Message: ${data.get('message') || ''}`
    );

    if (!CONTACT_EMAIL) {
      alert('Please add your contact email in assets/script.js before using the inquiry form.');
      window.open(INSTAGRAM_URL, '_blank', 'noopener');
      return;
    }

    window.location.href =
      mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body};
  });
});
