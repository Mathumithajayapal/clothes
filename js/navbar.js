function toggleRTL() {
  const html = document.documentElement;
  const isRTL = html.getAttribute('dir') === 'rtl';
  if (isRTL) {
    html.removeAttribute('dir');
    html.setAttribute('lang', 'en');
    localStorage.setItem('rtlMode', 'false');
  } else {
    html.setAttribute('dir', 'rtl');
    html.setAttribute('lang', 'ar');
    localStorage.setItem('rtlMode', 'true');
  }
  updateRTLButton();
}

function updateRTLButton() {
  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
  const btn = document.getElementById('rtlToggleLabel');
  const btnMobile = document.getElementById('rtlToggleLabelMobile');
  if (btn) btn.textContent = isRTL ? 'LTR' : 'RTL';
  if (btnMobile) btnMobile.textContent = isRTL ? 'LTR' : 'RTL';
}

function isMobileView() {
  return window.innerWidth < 1024;
}

function renderNavbar(activePage) {
  const navHTML = `
  <!-- Loading Screen -->
  <div id="loading-screen">
    <div class="loader-ring"></div>
    <div class="loader-text">Crème Façon</div>
  </div>

  <!-- Mobile Menu Overlay -->
  <div id="mobileOverlay" class="mobile-overlay" onclick="closeMobileMenu()"></div>

  <!-- Mobile Slide Menu (right side) -->
  <div id="mobileMenu" class="mobile-slide-menu">
    <div class="mobile-slide-header">
      <a href="index.html" class="flex items-center gap-1 flex-shrink-0 min-w-0">
        <span class="font-playfair text-[40px] font-extrabold dark:text-white tracking-tight">C<span class="text-[#a0722a]">F</span>B</span>
        <span class="inline-block text-[12px] uppercase tracking-[5px] font-black text-[#1a1a1a] dark:text-white ml-1 mt-1 whitespace-nowrap">Crème Façon</span>
      </a>
      <button onclick="closeMobileMenu()" class="mobile-close-btn" aria-label="Close menu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <div class="mobile-slide-body">
      <!-- Navigation Links -->
      <div class="mobile-nav-section">
        <div class="mobile-nav-item">
          <button class="mobile-nav-link mobile-dropdown-trigger" onclick="toggleMobileDropdown(this)">
            Home
            <svg class="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="mobile-submenu hidden">
            <a href="index.html" class="mobile-sub-link">Home 1</a>
            <a href="home2.html" class="mobile-sub-link">Home 2</a>
          </div>
        </div>
        <a href="about.html" class="mobile-nav-link" onclick="closeMobileMenu()">About</a>
        <a href="shop.html" class="mobile-nav-link" onclick="closeMobileMenu()">Shop</a>
        <a href="collections.html" class="mobile-nav-link" onclick="closeMobileMenu()">Collections</a>
        <a href="sale.html" class="mobile-nav-link" onclick="closeMobileMenu()">Sale</a>
        <a href="contact.html" class="mobile-nav-link" onclick="closeMobileMenu()">Contact</a>
      </div>

      <!-- Divider -->
      <div class="mobile-divider"></div>

      <!-- Dark Mode Toggle -->
      <div class="mobile-controls-section">
        <button onclick="toggleDarkMode()" class="mobile-control-row">
          <span class="mobile-control-label">Theme</span>
          <div class="mobile-theme-toggle">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            <div class="mobile-toggle-track">
              <div class="mobile-toggle-thumb dark:hidden"></div>
              <div class="mobile-toggle-thumb hidden dark:block"></div>
            </div>
            <svg class="w-4 h-4 dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          </div>
        </button>

        <!-- RTL Toggle -->
        <button onclick="toggleRTL()" class="mobile-control-row">
          <span class="mobile-control-label">Direction</span>
          <div class="mobile-rtl-badge">
            <span id="rtlToggleLabelMobile">RTL</span>
          </div>
        </button>
      </div>

      <!-- Divider -->
      <div class="mobile-divider"></div>

      <!-- Login / Sign Up -->
      <div class="mobile-auth-links">
        <a href="login.html" class="mobile-nav-link" onclick="closeMobileMenu()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"/></svg>
          Login
        </a>
        <a href="signup.html" class="mobile-nav-link" onclick="closeMobileMenu()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z"/></svg>
          Sign Up
        </a>
      </div>
    </div>

    <!-- Mobile Menu Footer -->
    <div class="mobile-slide-footer">
      <div class="mobile-social-links">
        <a href="#" class="mobile-social-link"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
        <a href="#" class="mobile-social-link"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
        <a href="#" class="mobile-social-link"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
      </div>
      <p class="mobile-footer-text">&copy; Crème Façon</p>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" class="toast">
    <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
    <span id="toastMessage">Item added to cart</span>
  </div>

  <!-- Navbar -->
  <nav id="navbar" class="navbar bg-white/80 dark:bg-[#0f0f0f]/80">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between h-16 sm:h-20">

        <!-- Logo (always left) -->
        <a href="index.html" class="flex items-center gap-1 flex-shrink-0 min-w-0">
          <span class="font-playfair text-[40px] font-extrabold text-[#1a1a1a] dark:text-white tracking-tight">C<span class="text-[#a0722a]">F</span>B</span>
          <span class="inline-block text-[12px] uppercase tracking-[5px] sm:tracking-[5px] font-black text-[#1a1a1a] dark:text-white ml-1 sm:ml-2 mt-1 whitespace-nowrap">Crème Façon</span>
        </a>

        <!-- Desktop Navigation (center) -->
        <div class="hidden lg:flex items-center gap-8">
          <div class="relative group">
            <button class="nav-link flex items-center gap-1 ${activePage === 'home' ? 'active' : ''} outline-none cursor-pointer">
              Home
              <svg class="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div class="absolute top-full left-0 mt-2 bg-white dark:bg-[#1a1a1a] shadow-xl rounded-lg py-3 min-w-[180px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[1001]">
              <a href="index.html" class="block px-5 py-2.5 text-sm text-[#1a1a1a] dark:text-white hover:text-[#a0722a] dark:hover:text-[#a0722a] hover:bg-gray-50 dark:hover:bg-white/5 transition-all font-medium">Home 1</a>
              <a href="home2.html" class="block px-5 py-2.5 text-sm text-[#1a1a1a] dark:text-white hover:text-[#a0722a] dark:hover:text-[#a0722a] hover:bg-gray-50 dark:hover:bg-white/5 transition-all font-medium">Home 2</a>
            </div>
          </div>
          <a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">About</a>
          <a href="shop.html" class="nav-link ${activePage === 'shop' ? 'active' : ''}">Shop</a>
          <a href="collections.html" class="nav-link ${activePage === 'collections' ? 'active' : ''}">Collections</a>
          <a href="sale.html" class="nav-link ${activePage === 'sale' ? 'active' : ''}">Sale</a>
          <a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a>
        </div>

        <!-- Desktop Right Icons -->
        <div class="hidden lg:flex items-center gap-4 flex-shrink-0">
          <!-- Dark Mode Toggle -->
          <button onclick="toggleDarkMode()" class="w-9 h-9 flex items-center justify-center text-[#1a1a1a] dark:text-white hover:text-[#a0722a] dark:hover:text-[#a0722a] transition-colors rounded-full font-medium" title="Toggle Dark Mode">
            <svg id="sunIcon" class="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            <svg id="moonIcon" class="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          </button>

          <!-- RTL Toggle -->
          <button onclick="toggleRTL()" class="h-9 px-3 flex items-center justify-center text-xs font-bold uppercase tracking-wider text-[#1a1a1a] dark:text-white hover:text-[#a0722a] dark:hover:text-[#a0722a] border border-gray-200 dark:border-gray-700 hover:border-[#a0722a] dark:hover:border-[#a0722a] rounded-full transition-all" title="Toggle text direction">
            <span id="rtlToggleLabel">RTL</span>
          </button>

          <!-- Auth Links -->
          <div class="flex items-center gap-3 ml-2 pl-4 border-l border-gray-200 dark:border-gray-700">
            <a href="login.html" class="px-4 py-2 border border-black dark:border-white text-[#1a1a1a] dark:text-white text-xs font-bold uppercase tracking-wider rounded-full hover:border-[#a0722a] dark:hover:border-[#a0722a] hover:text-[#a0722a] dark:hover:text-[#a0722a] transition-all">Login</a>
            <a href="signup.html" class="px-4 py-2 bg-[#1a1a1a] dark:bg-white text-white dark:text-[#1a1a1a] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#a0722a] dark:hover:bg-[#a0722a] hover:text-white dark:hover:text-white transition-colors">Register</a>
          </div>
        </div>

        <!-- Mobile/Tablet Hamburger (right) -->
        <button onclick="openMobileMenu()" class="lg:hidden text-[#1a1a1a] dark:text-white flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors font-medium" aria-label="Open menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
        </button>

      </div>
    </div>
  </nav>

  <!-- Scroll to Top -->
  <button id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg>
  </button>
  `;
  document.body.insertAdjacentHTML('afterbegin', navHTML);

  if (!document.getElementById('navbarExtraStyles')) {
    const style = document.createElement('style');
    style.id = 'navbarExtraStyles';
    style.textContent = `
      /* ==============================
         MOBILE SLIDE MENU (from right)
         ============================== */
      .mobile-overlay {
        position: fixed; inset: 0; z-index: 1999;
        background: rgba(0,0,0,0.5);
        opacity: 0; visibility: hidden;
        transition: opacity 0.35s ease, visibility 0.35s ease;
        -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px);
      }
      .mobile-overlay.open { opacity: 1; visibility: visible; }

      .mobile-slide-menu {
        position: fixed; top: 0; right: 0;
        width: min(380px, 85vw); height: 100vh; height: 100dvh;
        z-index: 2000;
        background: white;
        transform: translateX(100%);
        transition: transform 0.4s cubic-bezier(0.32, 0.72, 0, 1);
        display: flex; flex-direction: column;
        overflow: hidden;
        box-shadow: -8px 0 30px rgba(0,0,0,0.1);
      }
      .mobile-slide-menu.open { transform: translateX(0); }
      .dark .mobile-slide-menu { background: #0f0f0f; box-shadow: -8px 0 30px rgba(0,0,0,0.5); }

      .mobile-slide-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid rgba(0,0,0,0.06);
        flex-shrink: 0;
      }
      .dark .mobile-slide-header { border-color: rgba(255,255,255,0.08); }

      .mobile-close-btn {
        width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
        border-radius: 50%; color: #6b7280; transition: all 0.2s;
      }
      .mobile-close-btn:hover { background: rgba(0,0,0,0.05); color: #111; }
      .dark .mobile-close-btn { color: #9ca3af; }
      .dark .mobile-close-btn:hover { background: rgba(255,255,255,0.08); color: white; }

      .mobile-slide-body {
        flex: 1; overflow-y: auto; overscroll-behavior: contain;
        padding: 0.5rem 0;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }
      .mobile-slide-body::-webkit-scrollbar { display: none; }

      /* Navigation Links */
      .mobile-nav-section { padding: 0.25rem 0.75rem; }

      .mobile-nav-link {
        display: flex; align-items: center; justify-content: space-between;
        width: 100%; padding: 0.75rem 1rem;
        font-size: 0.8125rem; font-weight: 600;
        letter-spacing: 0.1em; text-transform: uppercase;
        color: #1f2937; text-decoration: none;
        border-radius: 10px; transition: all 0.2s;
      }
      .mobile-nav-link:hover { background: rgba(160,114,42,0.08); color: #a0722a; }
      .dark .mobile-nav-link { color: #e5e7eb; }
      .dark .mobile-nav-link:hover { background: rgba(160,114,42,0.1); color: #a0722a; }

      .mobile-submenu { padding: 0 0.5rem 0.25rem; }
      .mobile-sub-link {
        display: block; padding: 0.6rem 1rem;
        font-size: 0.8125rem; color: #6b7280; text-decoration: none;
        border-radius: 8px; transition: all 0.2s;
      }
      .mobile-sub-link:hover { color: #a0722a; background: rgba(160,114,42,0.06); }
      .dark .mobile-sub-link { color: #9ca3af; }
      .dark .mobile-sub-link:hover { color: #a0722a; background: rgba(160,114,42,0.08); }

      .mobile-dropdown-trigger svg { transition: transform 0.3s ease; }
      .mobile-dropdown-trigger svg.rotate-180 { transform: rotate(180deg); }

      /* Divider */
      .mobile-divider {
        height: 1px; margin: 0.5rem 1.25rem;
        background: rgba(0,0,0,0.06);
      }
      .dark .mobile-divider { background: rgba(255,255,255,0.08); }

      /* Controls Section */
      .mobile-controls-section { padding: 0.25rem 0.75rem; }

      .mobile-control-row {
        display: flex; align-items: center; justify-content: space-between;
        width: 100%; padding: 0.7rem 1rem;
        border-radius: 10px; transition: all 0.2s;
        cursor: pointer; border: none; background: none;
        text-align: start;
      }
      .mobile-control-row:hover { background: rgba(0,0,0,0.03); }
      .dark .mobile-control-row:hover { background: rgba(255,255,255,0.04); }

      .mobile-control-label {
        font-size: 0.8125rem; font-weight: 600;
        letter-spacing: 0.1em; text-transform: uppercase;
        color: #1f2937;
      }
      .dark .mobile-control-label { color: #e5e7eb; }

      .mobile-theme-toggle {
        display: flex; align-items: center; gap: 0.5rem;
        color: #6b7280;
      }
      .dark .mobile-theme-toggle { color: #9ca3af; }

      .mobile-toggle-track {
        width: 36px; height: 20px; border-radius: 10px;
        background: #d1d5db; position: relative;
        transition: background 0.3s;
      }
      .dark .mobile-toggle-track { background: #4b5563; }

      .mobile-toggle-thumb {
        position: absolute; top: 2px; left: 2px;
        width: 16px; height: 16px; border-radius: 50%;
        background: white; transition: transform 0.3s;
      }
      .dark .mobile-toggle-thumb { transform: translateX(16px); }

      .mobile-rtl-badge {
        padding: 0.3rem 0.75rem;
        font-size: 0.6875rem; font-weight: 700;
        letter-spacing: 0.1em; text-transform: uppercase;
        border: 1.5px solid #d1d5db; border-radius: 20px;
        color: #374151; transition: all 0.2s;
      }
      .dark .mobile-rtl-badge { border-color: #4b5563; color: #d1d5db; }
      .mobile-rtl-badge:hover { border-color: #a0722a; color: #a0722a; }

      /* Auth Links (Login / Sign Up as menu items) */
      .mobile-auth-links { padding: 0.25rem 0.75rem; }

      .mobile-auth-links .mobile-nav-link {
        justify-content: flex-start; gap: 0.75rem;
      }

      /* Footer */
      .mobile-slide-footer {
        flex-shrink: 0; padding: 1rem 1.25rem;
        border-top: 1px solid rgba(0,0,0,0.06);
        text-align: center;
      }
      .dark .mobile-slide-footer { border-color: rgba(255,255,255,0.08); }

      .mobile-social-links {
        display: flex; justify-content: center; gap: 1rem;
        margin-bottom: 0.75rem;
      }
      .mobile-social-link {
        width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
        border-radius: 50%; color: #9ca3af; transition: all 0.2s;
      }
      .mobile-social-link:hover { color: #a0722a; background: rgba(160,114,42,0.08); }

      .mobile-footer-text {
        font-size: 0.625rem; color: #9ca3af;
        letter-spacing: 0.05em; text-transform: uppercase;
      }

      /* ==============================
         RTL OVERRIDES
         ============================== */
      [dir="rtl"] .navbar { direction: rtl; text-align: right; }
      [dir="rtl"] .dropdown-menu { left: auto; right: 0; }
      [dir="rtl"] .nav-link::after { left: auto; right: 0; }
      [dir="rtl"] .dropdown { direction: rtl; }
      [dir="rtl"] .mobile-slide-menu { right: auto; left: 0; transform: translateX(-100%); }
      [dir="rtl"] .mobile-slide-menu.open { transform: translateX(0); }
      [dir="rtl"] .mobile-submenu { padding-left: 0; padding-right: 0.5rem; }
    `;
    document.head.appendChild(style);
  }

  /* Close mobile menu on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (typeof closeMobileMenu === 'function') closeMobileMenu();
    }
  });

  /* Restore RTL state from localStorage */
  var savedRTL = localStorage.getItem('rtlMode');
  if (savedRTL === 'true') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  }
  updateRTLButton();
}