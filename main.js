// ============================================
// LEZZETSEPETİ - MAIN INTERACTIVE JAVASCRIPT
// Comprehensive functionality for all pages
// ============================================

// ============================================
// 1. MOBILE MENU & NAVIGATION
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const header = document.querySelector('.header-main');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            header.classList.toggle('mobile-menu-open');
        });
    }

    // User dropdown toggle (mobile compatibility)
    const userBtn = document.querySelector('.user-btn');
    const userDropdown = document.querySelector('.user-dropdown');

    if (userBtn && window.innerWidth <= 768) {
        userBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });

        document.addEventListener('click', function (e) {
            if (!userBtn.contains(e.target)) {
                userDropdown.classList.remove('show');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ============================================
// 2. CART FUNCTIONALITY
// ============================================

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.querySelectorAll('.cart-item');
    if (cartCount && cartItems) {
        cartCount.textContent = cartItems.length;
    }
}

// Quantity controls
function initCartQuantityControls() {
    const quantitySelectors = document.querySelectorAll('.quantity-selector');

    quantitySelectors.forEach(selector => {
        const minusBtn = selector.querySelector('.quantity-btn:first-child');
        const plusBtn = selector.querySelector('.quantity-btn:last-child');
        const input = selector.querySelector('input');

        if (minusBtn && plusBtn && input) {
            minusBtn.addEventListener('click', function (e) {
                e.preventDefault();
                let value = parseInt(input.value);
                if (value > 1) {
                    input.value = value - 1;
                    updateCartTotals();
                    addRippleEffect(this);
                }
            });

            plusBtn.addEventListener('click', function (e) {
                e.preventDefault();
                let value = parseInt(input.value);
                if (value < 99) {
                    input.value = value + 1;
                    updateCartTotals();
                    addRippleEffect(this);
                }
            });
        }
    });
}

// Update cart totals
function updateCartTotals() {
    const cartItems = document.querySelectorAll('.cart-item');
    let subtotal = 0;

    cartItems.forEach(item => {
        const price = parseFloat(item.querySelector('.cart-item-price').textContent.replace('₺', ''));
        const quantity = parseInt(item.querySelector('.quantity-selector input').value);
        const total = price * quantity;

        item.querySelector('.cart-item-total').textContent = '₺' + total;
        subtotal += total;
    });

    const delivery = 20;
    const discount = 50;
    const total = subtotal + delivery - discount;

    const summaryRows = document.querySelectorAll('.summary-row');
    if (summaryRows.length >= 4) {
        summaryRows[0].querySelector('span:last-child').textContent = '₺' + subtotal;
        summaryRows[1].querySelector('span:last-child').textContent = '₺' + delivery;
        summaryRows[2].querySelector('span:last-child').textContent = '-₺' + discount;
        summaryRows[3].querySelector('strong').textContent = '₺' + total;
    }
}

// Remove item from cart
function initRemoveButtons() {
    const removeButtons = document.querySelectorAll('.remove-item');

    removeButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const cartItem = this.closest('.cart-item');

            // Add fade-out animation
            cartItem.style.opacity = '0';
            cartItem.style.transform = 'translateX(-20px)';
            cartItem.style.transition = 'all 0.3s ease';

            setTimeout(() => {
                cartItem.remove();
                updateCartCount();
                updateCartTotals();
                showToast('Ürün sepetten kaldırıldı', 'success');
            }, 300);
        });
    });
}

// Add to cart functionality
function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();

            // Add animation
            this.classList.add('adding');
            addRippleEffect(this);

            setTimeout(() => {
                this.classList.remove('adding');
                this.innerHTML = '<i class="fas fa-check"></i> Sepete Eklendi';
                this.style.background = 'var(--success)';

                updateCartCount();
                showToast('Ürün sepete eklendi!', 'success');

                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-cart-plus"></i> Sepete Ekle';
                    this.style.background = '';
                }, 2000);
            }, 500);
        });
    });
}

// ============================================
// 3. RESTAURANT & MENU FILTERS
// ============================================

// Filter restaurants
function initRestaurantFilters() {
    const filterCheckboxes = document.querySelectorAll('.filter-options input[type="checkbox"]');

    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            filterRestaurants();
            addRippleEffect(this.parentElement);
        });
    });
}

function filterRestaurants() {
    // Get selected filters
    const selected = {};
    document.querySelectorAll('.filter-group').forEach(group => {
        const category = group.querySelector('h4').textContent;
        const checked = Array.from(group.querySelectorAll('input:checked'))
            .map(cb => cb.parentElement.textContent.trim());
        if (checked.length > 0) {
            selected[category] = checked;
        }
    });

    // Filter logic would go here
    console.log('Filtering with:', selected);
    showToast('Filtreler uygulandı', 'info');
}

// Menu category filtering
function initMenuCategories() {
    const categoryButtons = document.querySelectorAll('.menu-category');

    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active from all
            categoryButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
            addRippleEffect(this);

            // Filter would happen here
            showToast(this.textContent + ' kategorisi seçildi', 'info');
        });
    });
}

// Order filters
function initOrderFilters() {
    const orderFilters = document.querySelectorAll('.order-filter');

    orderFilters.forEach(filter => {
        filter.addEventListener('click', function () {
            orderFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            addRippleEffect(this);
        });
    });
}

// ============================================
// 4. FORM VALIDATION & SUBMISSION
// ============================================

// Login form validation
function initLoginForm() {
    const loginForm = document.querySelector('.auth-form');
    if (!loginForm || !loginForm.closest('.auth-page')) return;

    const pageTitle = document.querySelector('.auth-header h1');
    if (pageTitle && pageTitle.textContent.includes('Hoş Geldin')) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;

            if (!validateEmail(email)) {
                showToast('Geçerli bir e-posta adresi girin', 'error');
                return;
            }

            if (password.length < 6) {
                showToast('Şifre en az 6 karakter olmalı', 'error');
                return;
            }

            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Giriş yapılıyor...';

            // Simulate API call
            setTimeout(() => {
                showToast('Giriş başarılı! Yönlendiriliyorsunuz...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1500);
        });
    }
}

// Register form validation
function initRegisterForm() {
    const registerForm = document.getElementById('registerForm') ||
        (document.querySelector('.auth-form') &&
            document.querySelector('.auth-header h1')?.textContent.includes('Hesap') ?
            document.querySelector('.auth-form') : null);

    if (!registerForm) return;

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const inputs = this.querySelectorAll('input[type="text"], input[type="email"], input[type="password"], input[type="tel"]');
        const termsCheckbox = this.querySelector('#terms');

        // Validate all fields
        let isValid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                showToast(input.previousElementSibling.textContent + ' alanını doldurun', 'error');
                isValid = false;
            }
        });

        if (!isValid) return;

        const email = this.querySelector('input[type="email"]').value;
        if (!validateEmail(email)) {
            showToast('Geçerli bir e-posta adresi girin', 'error');
            return;
        }

        const password = this.querySelector('input[type="password"]').value;
        if (password.length < 8) {
            showToast('Şifre en az 8 karakter olmalı', 'error');
            return;
        }

        if (termsCheckbox && !termsCheckbox.checked) {
            showToast('Kullanım koşullarını kabul etmelisiniz', 'error');
            return;
        }

        // Show loading
        const submitBtn = this.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Kaydediliyor...';

        // Simulate API call
        setTimeout(() => {
            showToast('Kayıt başarılı! Hoş geldiniz!', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 1500);
    });
}

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Password toggle visibility
function initPasswordToggle() {
    const passwordInputs = document.querySelectorAll('input[type="password"]');

    passwordInputs.forEach(input => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.innerHTML = '<i class="fas fa-eye"></i>';
        toggle.style.cssText = 'position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--gray-500);cursor:pointer;';

        toggle.addEventListener('click', function () {
            if (input.type === 'password') {
                input.type = 'text';
                this.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                input.type = 'password';
                this.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });

        wrapper.appendChild(toggle);
    });
}

// ============================================
// 5. ANIMATIONS & UI EFFECTS
// ============================================

// Ripple effect for buttons
function addRippleEffect(element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = event.clientX - rect.left - size / 2 + 'px';
    ripple.style.top = event.clientY - rect.top - size / 2 + 'px';

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

// Toast notification system
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icon = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'info': 'fa-info-circle',
        'warning': 'fa-exclamation-triangle'
    }[type] || 'fa-info-circle';

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Scroll reveal animations
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.restaurant-card, .category-card, .step-card, .menu-item, .cart-item').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Lazy load images
function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
}

// ============================================
// 6. SEARCH FUNCTIONALITY
// ============================================

function initSearch() {
    const searchInputs = document.querySelectorAll('.search-form input[type="text"]');

    searchInputs.forEach(input => {
        let timeout;
        input.addEventListener('input', function () {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                if (this.value.length >= 3) {
                    console.log('Searching for:', this.value);
                    // Search logic would go here
                }
            }, 500); // Debounce
        });
    });
}

// ============================================
// 7. INITIALIZE ALL FEATURES
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize cart features
    initCartQuantityControls();
    initRemoveButtons();
    initAddToCart();
    updateCartCount();

    // Initialize filters
    initRestaurantFilters();
    initMenuCategories();
    initOrderFilters();

    // Initialize forms
    initLoginForm();
    initRegisterForm();
    initPasswordToggle();

    // Initialize animations
    initScrollReveal();
    initLazyLoading();

    // Initialize search
    initSearch();

    // Add CSS for animations
    addDynamicStyles();

    console.log('🍕 LezzetSepeti initialized successfully!');
});

// ============================================
// 8. DYNAMIC STYLES
// ============================================

function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Ripple effect */
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        /* Toast notifications */
        .toast {
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: var(--white);
            padding: 16px 24px;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 9999;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .toast.show {
            opacity: 1;
            transform: translateY(0);
        }
        
        .toast i {
            font-size: 20px;
        }
        
        .toast-success {
            border-left: 4px solid var(--success);
        }
        
        .toast-success i {
            color: var(--success);
        }
        
        .toast-error {
            border-left: 4px solid var(--danger);
        }
        
        .toast-error i {
            color: var(--danger);
        }
        
        .toast-info {
            border-left: 4px solid var(--info);
        }
        
        .toast-info i {
            color: var(--info);
        }
        
        .toast-warning {
            border-left: 4px solid var(--warning);
        }
        
        .toast-warning i {
            color: var(--warning);
        }
        
        /* Scroll reveal */
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
        
        .reveal.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Button loading state */
        .adding {
            position: relative;
            pointer-events: none;
        }
        
        .adding::after {
            content: '';
            position: absolute;
            width: 16px;
            height: 16px;
            border: 2px solid var(--white);
            border-right-color: transparent;
            border-radius: 50%;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            animation: spin 0.6s linear infinite;
        }
        
        @keyframes spin {
            to { transform: translateY(-50%) rotate(360deg); }
        }
        
        /* Mobile menu */
        .mobile-menu-open .search-bar,
        .mobile-menu-open .header-actions {
            display: flex;
            flex-direction: column;
        }
        
        /* User dropdown mobile */
        .user-dropdown.show {
            opacity: 1 !important;
            visibility: visible !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}
