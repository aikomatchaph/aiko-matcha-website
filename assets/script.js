
const CONTACT_EMAIL = "aikomatchaph@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/aikomatchaph/";

// WEBSITE FUNCTIONS
document.addEventListener('DOMContentLoaded', function () {

  // HAMBURGER MENU
  document.addEventListener('click', function (e) {
    const menuButton = e.target.closest('.menu-toggle');

    if (!menuButton) return;

    const mobileMenu = document.querySelector('.mobile-nav');

    if (!mobileMenu) return;

    const isOpen = mobileMenu.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close menu' : 'Open menu'
    );
  });

  // CLOSE MENU AFTER CLICKING A LINK
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.mobile-nav a')) return;

    const mobileMenu = document.querySelector('.mobile-nav');
    const menuButton = document.querySelector('.menu-toggle');

    if (mobileMenu) {
      mobileMenu.classList.remove('open');
    }

    if (menuButton) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    }
  });

  // UPDATE CART COUNT
  updateCartCount();

  // AUTOMATIC COPYRIGHT YEAR
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // INQUIRY FORM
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

});

// CART FUNCTIONS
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
    (total, item) =>
      total + Math.max(0, Number(item.quantity) || 0),
    0
  );

  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = count;
  });
}

// REFRESH CART WHEN RETURNING TO A PAGE
window.addEventListener('pageshow', updateCartCount);

// REFRESH CART WHEN ANOTHER TAB CHANGES IT
window.addEventListener('storage', function (e) {
  if (e.key === 'aikoCart') {
    updateCartCount();
  }
});
