function renderFooter() {
  const styleTag = document.getElementById('footerExtraStyles') || document.createElement('style');
  styleTag.id = 'footerExtraStyles';
  styleTag.textContent = `
    #site-footer { background: #0f0f0f; }
    #site-footer .footer-brand-text { color: #ffffff; }
    #site-footer .footer-brand-sub { color: rgba(255,255,255,0.45); }
    #site-footer .footer-desc { color: rgba(255,255,255,0.5); }
    #site-footer .footer-heading { color: #ffffff; }
    #site-footer .footer-link { color: rgba(255,255,255,0.5); }
    #site-footer .footer-link:hover { color: #c9a96e; }
    #site-footer .footer-divider { border-color: rgba(255,255,255,0.07); }
    #site-footer .footer-contact-text { color: rgba(255,255,255,0.5); }
    #site-footer .footer-copyright { color: rgba(255,255,255,0.4); }
    #site-footer .footer-social-icon {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.1);
      color: rgba(255,255,255,0.45);
    }
    #site-footer .footer-social-icon:hover {
      background: rgba(201,169,110,0.15);
      border-color: rgba(201,169,110,0.4);
      color: #c9a96e;
    }
    #site-footer .footer-payment-card {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      color: rgba(255,255,255,0.55);
    }
    #site-footer .footer-newsletter-input {
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.12);
      color: #ffffff;
    }
    #site-footer .footer-newsletter-input::placeholder { color: rgba(255,255,255,0.4); }
    #site-footer .footer-newsletter-input:focus {
      border-color: #c9a96e;
      box-shadow: 0 0 0 2px rgba(201,169,110,0.12);
      background: rgba(255,255,255,0.1);
    }

    /* Light mode */
    html:not(.dark) #site-footer { background: #111111; }

    /* Dark mode */
    html.dark #site-footer { background: #0a0a0a; }
  `;
  document.head.appendChild(styleTag);

  const footerHTML = `
  <footer id="site-footer">
    <!-- Top gradient line -->
    <div class="h-px bg-gradient-to-r from-transparent via-[#c9a96e]/20 to-transparent dark:from-transparent dark:via-[#c9a96e]/10 dark:to-transparent"></div>

    <div class="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 pt-14 sm:pt-16 lg:pt-20 pb-8">

      <!-- Main Footer Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-8 lg:gap-10 pb-12 sm:pb-14 lg:pb-16 footer-divider border-b">

        <!-- Brand Column -->
        <div class="sm:col-span-2 lg:col-span-4">
          <a href="index.html" class="flex items-center gap-1 flex-shrink-0 min-w-0 mb-5 sm:mb-6">
            <span class="font-playfair text-[40px] font-extrabold footer-brand-text tracking-tight">C<span class="text-[#c9a96e]">F</span>B</span>
            <span class="inline-block text-[12px] uppercase tracking-[5px] sm:tracking-[5px] font-black footer-brand-sub ml-1 sm:ml-2 mt-1 whitespace-nowrap">Crème Façon</span>
          </a>
          <p class="footer-desc text-sm leading-relaxed mb-6 sm:mb-7 max-w-xs lg:max-w-[280px]">Curating the finest fashion pieces from world-renowned designers. Exclusive clothing, accessories, and lifestyle products that define modern elegance.</p>
          <div class="flex gap-3">
            <a href="#" class="footer-social-icon w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300" aria-label="Facebook">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" class="footer-social-icon w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300" aria-label="Instagram">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" class="footer-social-icon w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300" aria-label="Twitter">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
            <a href="#" class="footer-social-icon w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300" aria-label="Pinterest">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24 18.635 24 24.019 18.633 24.019 12.013 24.019 5.393 18.635.026 12.017.026L12.017 0z"/></svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="lg:col-span-2 lg:col-start-5">
          <h4 class="footer-heading font-semibold text-xs uppercase tracking-[0.2em] mb-5 sm:mb-6">Quick Links</h4>
          <ul class="space-y-3">
            <li><a href="about.html" class="footer-link text-sm transition-colors duration-300">About Us</a></li>
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Shop All</a></li>
            <li><a href="collections.html" class="footer-link text-sm transition-colors duration-300">Collections</a></li>
            <li><a href="new-arrivals.html" class="footer-link text-sm transition-colors duration-300">New Arrivals</a></li>
            <li><a href="sale.html" class="footer-link text-sm transition-colors duration-300">Sale</a></li>
            <li><a href="lookbook.html" class="footer-link text-sm transition-colors duration-300">Lookbook</a></li>
          </ul>
        </div>

        <!-- Categories -->
        <div class="lg:col-span-2">
          <h4 class="footer-heading font-semibold text-xs uppercase tracking-[0.2em] mb-5 sm:mb-6">Categories</h4>
          <ul class="space-y-3">
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Women's Fashion</a></li>
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Men's Fashion</a></li>
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Kids Collection</a></li>
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Accessories</a></li>
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Footwear</a></li>
            <li><a href="shop.html" class="footer-link text-sm transition-colors duration-300">Jewelry</a></li>
          </ul>
        </div>

        <!-- Support -->
        <div class="lg:col-span-2 lg:col-start-9">
          <h4 class="footer-heading font-semibold text-xs uppercase tracking-[0.2em] mb-5 sm:mb-6">Support</h4>
          <ul class="space-y-3">
            <li><a href="faq.html" class="footer-link text-sm transition-colors duration-300">FAQ</a></li>
            <li><a href="contact.html" class="footer-link text-sm transition-colors duration-300">Contact Us</a></li>
            <li><a href="#" class="footer-link text-sm transition-colors duration-300">Shipping Policy</a></li>
            <li><a href="#" class="footer-link text-sm transition-colors duration-300">Returns & Exchanges</a></li>
            <li><a href="#" class="footer-link text-sm transition-colors duration-300">Size Guide</a></li>
            <li><a href="#" class="footer-link text-sm transition-colors duration-300">Track Order</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="sm:col-span-2 lg:col-span-2 lg:col-start-11">
          <h4 class="footer-heading font-semibold text-xs uppercase tracking-[0.2em] mb-5 sm:mb-6">Newsletter</h4>
          <p class="footer-desc text-sm mb-5 leading-relaxed">Subscribe for exclusive offers, new arrivals, and fashion inspiration.</p>
          <form class="flex gap-2" onsubmit="event.preventDefault();">
            <input type="email" placeholder="Your email" class="footer-newsletter-input flex-1 min-w-0 rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-all">
            <button type="submit" class="bg-[#c9a96e] hover:bg-[#b8923a] text-white px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex-shrink-0 shadow-lg shadow-[#c9a96e]/20 hover:shadow-[#c9a96e]/30">
              Join
            </button>
          </form>
        </div>

      </div>

      <!-- Contact Info Row -->
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 py-7 sm:py-8 footer-divider border-b">
        <div class="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-6 text-sm">
          <span class="footer-contact-text flex items-center gap-2.5">
            <svg class="w-4 h-4 text-[#c9a96e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            123 Fashion Avenue, New York, NY 10001
          </span>
          <span class="footer-contact-text flex items-center gap-2.5">
            <svg class="w-4 h-4 text-[#c9a96e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            +1 (555) 123-4567
          </span>
          <span class="footer-contact-text flex items-center gap-2.5">
            <svg class="w-4 h-4 text-[#c9a96e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <span class="truncate max-w-[200px] sm:max-w-none">hello@cremefacon.com</span>
          </span>
        </div>
      </div>

      <!-- Payment & Copyright Row -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 pt-7 sm:pt-8">
        <p class="footer-copyright text-sm">&copy; 2026 Crème Façon. All rights reserved.</p>
        <div class="flex items-center gap-2.5 flex-wrap justify-center">
          <div class="footer-payment-card h-8 px-3 rounded-md flex items-center justify-center text-[0.65rem] font-bold tracking-wider transition-colors">VISA</div>
          <div class="footer-payment-card h-8 px-3 rounded-md flex items-center justify-center text-[0.65rem] font-bold tracking-wider transition-colors">MC</div>
          <div class="footer-payment-card h-8 px-3 rounded-md flex items-center justify-center text-[0.65rem] font-bold tracking-wider transition-colors">AMEX</div>
          <div class="footer-payment-card h-8 px-3 rounded-md flex items-center justify-center text-[0.65rem] font-bold tracking-wider transition-colors">PAYPAL</div>
          <div class="footer-payment-card h-8 px-3 rounded-md flex items-center justify-center text-[0.65rem] font-bold tracking-wider transition-colors">APPLE</div>
          <div class="footer-payment-card h-8 px-3 rounded-md flex items-center justify-center text-[0.65rem] font-bold tracking-wider transition-colors">GPay</div>
        </div>
      </div>

    </div>
  </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}