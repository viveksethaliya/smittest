/* =============================================
   BLOOMSCAPE - Premium Wholesale Flower Website
   JavaScript Interactions
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── Loading Screen ──
  const loader = document.querySelector('.loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1500);
  });

  // Fallback: hide loader after 3s max
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 3000);


  // ── Navbar Scroll Effect ──
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar shrink
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // Back to top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ── Mobile Menu Toggle ──
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });


  // ── Dark / Light Mode Toggle ──
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }


  // ── Smooth Scrolling for Anchor Links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ── Scroll Reveal Animations ──
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ── Animated Counters ──
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    counterObserver.observe(statsSection);
  }

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        counter.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString();
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }


  // ── Floating Petals Generation ──
  const petalsContainer = document.querySelector('.floating-petals');
  if (petalsContainer) {
    for (let i = 0; i < 15; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.width = `${12 + Math.random() * 18}px`;
      petal.style.height = petal.style.width;
      petal.style.animationDuration = `${8 + Math.random() * 12}s`;
      petal.style.animationDelay = `${Math.random() * 10}s`;
      petalsContainer.appendChild(petal);
    }
  }


  // ── Contact Form Validation ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const business = document.getElementById('business').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const requirement = document.getElementById('requirement').value.trim();
      const quantity = document.getElementById('quantity').value.trim();

      // Basic validation
      let isValid = true;
      const fields = [
        { el: 'name', val: name, msg: 'Please enter your name' },
        { el: 'phone', val: phone, msg: 'Please enter your phone number' },
        { el: 'email', val: email, msg: 'Please enter a valid email' },
      ];

      // Clear previous errors
      contactForm.querySelectorAll('.form-error').forEach(el => el.remove());
      contactForm.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

      fields.forEach(field => {
        if (!field.val) {
          isValid = false;
          const input = document.getElementById(field.el);
          input.classList.add('error');
          input.style.borderColor = '#e74c3c';

          const errorMsg = document.createElement('span');
          errorMsg.className = 'form-error';
          errorMsg.style.cssText = 'color:#e74c3c;font-size:0.78rem;margin-top:4px;display:block;';
          errorMsg.textContent = field.msg;
          input.parentElement.appendChild(errorMsg);
        }
      });

      // Email validation
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        isValid = false;
        const input = document.getElementById('email');
        input.style.borderColor = '#e74c3c';

        const errorMsg = document.createElement('span');
        errorMsg.className = 'form-error';
        errorMsg.style.cssText = 'color:#e74c3c;font-size:0.78rem;margin-top:4px;display:block;';
        errorMsg.textContent = 'Please enter a valid email address';
        input.parentElement.appendChild(errorMsg);
      }

      if (isValid) {
        // Success feedback
        const submitBtn = contactForm.querySelector('.form-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '✓ Message Sent Successfully!';
        submitBtn.style.background = '#25D366';

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          contactForm.reset();
        }, 3000);
      }
    });

    // Clear error on input
    contactForm.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('focus', () => {
        input.style.borderColor = '';
        input.classList.remove('error');
        const error = input.parentElement.querySelector('.form-error');
        if (error) error.remove();
      });
    });
  }


  // =============================================
  // ── E-Commerce Functionality (Cart & Currency) ──
  // =============================================

  // 1. Currency Management
  const currencySwitcher = document.getElementById('currencySwitcher');
  let currentCurrency = localStorage.getItem('currency') || 'INR';

  if (currencySwitcher) {
    currencySwitcher.value = currentCurrency;
    currencySwitcher.addEventListener('change', (e) => {
      currentCurrency = e.target.value;
      localStorage.setItem('currency', currentCurrency);
      updatePrices();
      cart.render();
    });
  }

  function updatePrices() {
    document.querySelectorAll('.dynamic-price').forEach(el => {
      const priceInr = el.getAttribute('data-price-inr');
      const priceUsd = el.getAttribute('data-price-usd');
      if (currentCurrency === 'USD') {
        el.textContent = `$${priceUsd} / Box`;
      } else {
        el.textContent = `₹${priceInr} / Box`;
      }
    });
  }

  // Initial price setup
  updatePrices();


  // 2. Inject Cart Sidebar HTML Globally
  const cartHTML = `
    <div class="cart-overlay" id="cartOverlay"></div>
    <div class="cart-sidebar" id="cartSidebar">
      <div class="cart-header">
        <h3>Your Cart</h3>
        <button class="close-cart" id="closeCart">&times;</button>
      </div>
      <div class="cart-items" id="cartItems">
        <!-- Items injected here -->
      </div>
      <div class="cart-footer">
        <div class="cart-total">
          <span>Total:</span>
          <span id="cartTotal">₹0</span>
        </div>
        <button class="checkout-btn" id="checkoutBtn">
          Proceed to WhatsApp
        </button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', cartHTML);

  // 3. Cart State Management
  class ShoppingCart {
    constructor() {
      this.items = JSON.parse(localStorage.getItem('bloomscape_cart')) || [];
      this.badge = document.getElementById('cartBadge');
      this.cartItemsContainer = document.getElementById('cartItems');
      this.cartTotalEl = document.getElementById('cartTotal');
      
      this.render();
    }

    save() {
      localStorage.setItem('bloomscape_cart', JSON.stringify(this.items));
      this.render();
    }

    add(id, name, priceInr, priceUsd) {
      const existing = this.items.find(item => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        this.items.push({ id, name, priceInr: parseFloat(priceInr), priceUsd: parseFloat(priceUsd), qty: 1 });
      }
      this.save();
      openCart();
    }

    remove(id) {
      this.items = this.items.filter(item => item.id !== id);
      this.save();
    }

    updateQty(id, delta) {
      const item = this.items.find(item => item.id === id);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) this.remove(id);
        else this.save();
      }
    }

    render() {
      // Update badge
      const totalItems = this.items.reduce((sum, item) => sum + item.qty, 0);
      if (this.badge) this.badge.textContent = totalItems;

      // Update total
      let totalValue = 0;
      this.cartItemsContainer.innerHTML = '';

      if (this.items.length === 0) {
        this.cartItemsContainer.innerHTML = '<div class="cart-empty">Your cart is empty.</div>';
        this.cartTotalEl.textContent = currentCurrency === 'USD' ? '$0' : '₹0';
        return;
      }

      this.items.forEach(item => {
        const itemPrice = currentCurrency === 'USD' ? item.priceUsd : item.priceInr;
        totalValue += itemPrice * item.qty;
        const symbol = currentCurrency === 'USD' ? '$' : '₹';

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>${symbol}${itemPrice}</p>
          </div>
          <div class="cart-item-actions">
            <button class="qty-btn minus" data-id="${item.id}">-</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="qty-btn plus" data-id="${item.id}">+</button>
            <button class="remove-item" data-id="${item.id}">&times;</button>
          </div>
        `;
        this.cartItemsContainer.appendChild(div);
      });

      const symbol = currentCurrency === 'USD' ? '$' : '₹';
      this.cartTotalEl.textContent = `${symbol}${totalValue}`;

      // Attach events to new buttons
      this.cartItemsContainer.querySelectorAll('.minus').forEach(btn => {
        btn.addEventListener('click', (e) => this.updateQty(e.target.getAttribute('data-id'), -1));
      });
      this.cartItemsContainer.querySelectorAll('.plus').forEach(btn => {
        btn.addEventListener('click', (e) => this.updateQty(e.target.getAttribute('data-id'), 1));
      });
      this.cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => this.remove(e.target.getAttribute('data-id')));
      });
    }

    getCheckoutText() {
      let text = "Hello BloomScape Team! I would like to place a wholesale order:\n\n";
      let total = 0;
      const symbol = currentCurrency === 'USD' ? '$' : '₹';

      this.items.forEach(item => {
        const itemPrice = currentCurrency === 'USD' ? item.priceUsd : item.priceInr;
        total += itemPrice * item.qty;
        text += `- ${item.qty}x Box of ${item.name} (${symbol}${itemPrice * item.qty})\n`;
      });

      text += `\nTotal Estimated Cost: ${symbol}${total}\nCurrency: ${currentCurrency}\n\nPlease let me know the delivery schedule. Thank you!`;
      return encodeURIComponent(text);
    }
  }

  const cart = new ShoppingCart();

  // 4. Cart UI Toggles
  const cartToggle = document.getElementById('cartToggle');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartSidebar = document.getElementById('cartSidebar');
  const closeCartBtn = document.getElementById('closeCart');

  function openCart() {
    cartOverlay.classList.add('active');
    cartSidebar.classList.add('active');
  }

  function closeCart() {
    cartOverlay.classList.remove('active');
    cartSidebar.classList.remove('active');
  }

  if (cartToggle) cartToggle.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);


  // 5. Add to Cart Button Listeners
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const priceInr = btn.getAttribute('data-price-inr');
      const priceUsd = btn.getAttribute('data-price-usd');
      cart.add(id, name, priceInr, priceUsd);
    });
  });

  // 6. Checkout Button (WhatsApp)
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.items.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      const whatsappNumber = "919876543210";
      const message = cart.getCheckoutText();
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    });
  }

});
