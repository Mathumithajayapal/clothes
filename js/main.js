// Dark Mode
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('darkMode', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}
(function() {
  const saved = localStorage.getItem('darkMode');
  if (saved === 'true' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = 'dark';
  }
})();

// Loading Screen
window.addEventListener('load', function() {
  setTimeout(function() {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 800);
});

// Sticky Navbar
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
  const scrollBtn = document.getElementById('scroll-top');
  if (scrollBtn) {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
  }
});

// Search
function openSearch() {
  const m = document.getElementById('searchModal');
  if (m) { m.classList.add('open'); setTimeout(() => { const i = document.getElementById('searchInput'); if (i) i.focus(); }, 300); }
}
function closeSearch() {
  const m = document.getElementById('searchModal');
  if (m) m.classList.remove('open');
}
function performSearch() {
  const q = document.getElementById('searchInput');
  if (q && q.value.trim()) { showToast('Searching for "' + q.value + '"...'); closeSearch(); }
}
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeSearch(); });

// Cart & Wishlist Sidebars
function openCart() {
  document.getElementById('cartSidebar')?.classList.add('open');
  document.getElementById('sidebarOverlay')?.classList.add('visible');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('visible');
  document.body.style.overflow = '';
}
function openWishlist() {
  document.getElementById('wishlistSidebar')?.classList.add('open');
  document.getElementById('sidebarOverlay')?.classList.add('visible');
  document.body.style.overflow = 'hidden';
}
function closeWishlist() {
  document.getElementById('wishlistSidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('visible');
  document.body.style.overflow = '';
}
function closeAllSidebars() { closeCart(); closeWishlist(); }

// Mobile Menu
function openMobileMenu() {
  document.getElementById('mobileMenu')?.classList.add('open');
  document.getElementById('mobileOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
  document.getElementById('mobileOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}
function toggleMobileDropdown(btn) {
  const sub = btn.nextElementSibling;
  const icon = btn.querySelector('svg');
  if (sub) { sub.classList.toggle('hidden'); }
  if (icon) { icon.classList.toggle('rotate-180'); }
}

// Cart Quantity
function updateCartQty(btn, delta) {
  const container = btn.parentElement;
  const span = container.querySelector('span');
  let qty = parseInt(span.textContent) + delta;
  if (qty < 1) qty = 1;
  span.textContent = qty;
}

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toastMessage');
  if (toast && msg) {
    msg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
}

// Scroll Animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in').forEach(el => observer.observe(el));
}
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// Animated Counters
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        const suffix = entry.target.getAttribute('data-suffix') || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          entry.target.textContent = Math.floor(current).toLocaleString() + suffix;
        }, 16);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}
document.addEventListener('DOMContentLoaded', animateCounters);

// FAQ Accordion
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const icon = btn.querySelector('.faq-icon');
  const allAnswers = document.querySelectorAll('.faq-answer');
  const allIcons = document.querySelectorAll('.faq-icon');

  allAnswers.forEach(a => { if (a !== answer) a.classList.remove('open'); });
  allIcons.forEach(i => { if (i !== icon) i.classList.remove('rotated'); });

  if (answer) answer.classList.toggle('open');
  if (icon) icon.classList.toggle('rotated');
}

// Tabs
function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const btn = document.querySelector('[data-tab="' + tabId + '"]');
  const content = document.getElementById(tabId);
  if (btn) btn.classList.add('active');
  if (content) content.classList.add('active');
}

// Countdown Timer
function initCountdown(targetDate) {
  function update() {
    const now = new Date().getTime();
    const dist = targetDate - now;
    if (dist < 0) return;
    const days = Math.floor(dist / (1000 * 60 * 60 * 24));
    const hours = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((dist % (1000 * 60)) / 1000);

    const d = document.getElementById('countdown-days');
    const h = document.getElementById('countdown-hours');
    const m = document.getElementById('countdown-mins');
    const s = document.getElementById('countdown-secs');
    if (d) d.textContent = String(days).padStart(2, '0');
    if (h) h.textContent = String(hours).padStart(2, '0');
    if (m) m.textContent = String(mins).padStart(2, '0');
    if (s) s.textContent = String(secs).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

// Hero Slider
function initHeroSlider(sliderId) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;
  const slides = slider.querySelectorAll('.hero-slide');
  let current = 0;
  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
  }
  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 5000);
}

// Lazy Loading Images
function initLazyLoading() {
  const imgs = document.querySelectorAll('img[data-src]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        img.addEventListener('load', () => img.classList.add('loaded'));
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });
  imgs.forEach(img => observer.observe(img));
}
document.addEventListener('DOMContentLoaded', initLazyLoading);

// Product Quick View
function quickView(productName) {
  showToast('Quick view: ' + productName);
}

// Add to Cart
function addToCart(productName) {
  showToast(productName + ' added to cart');
}

// Add to Wishlist
function addToWishlist(productName) {
  showToast(productName + ' added to wishlist');
}

// Filter Toggle (Shop Page)
function toggleFilter(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden');
}

// Mobile Filter Sidebar
function openFilters() {
  const sidebar = document.getElementById('filterSidebar');
  const overlay = document.getElementById('filterOverlay');
  if (sidebar) sidebar.classList.remove('-translate-x-full');
  if (overlay) { overlay.classList.remove('hidden'); overlay.classList.add('opacity-50'); }
  document.body.style.overflow = 'hidden';
}
function closeFilters() {
  const sidebar = document.getElementById('filterSidebar');
  const overlay = document.getElementById('filterOverlay');
  if (sidebar) sidebar.classList.add('-translate-x-full');
  if (overlay) { overlay.classList.add('hidden'); overlay.classList.remove('opacity-50'); }
  document.body.style.overflow = '';
}

// Initialize hero slider if present
document.addEventListener('DOMContentLoaded', function() {
  initHeroSlider('heroSlider');
});
