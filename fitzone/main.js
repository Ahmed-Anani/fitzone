document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    // 1. TOAST NOTIFICATION SYSTEM
    // =============================================
    function showToast(msg, type = 'success') {
        let toast = document.getElementById('fitzone-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'fitzone-toast';
            toast.style.cssText = `
                position: fixed; bottom: 24px; right: 24px; z-index: 9999;
                padding: 14px 24px; border-radius: 6px; font-family: 'Inter', sans-serif;
                font-size: 14px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;
                transition: all 0.3s ease; opacity: 0; transform: translateY(20px);
                pointer-events: none;
            `;
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.style.background = type === 'success' ? '#ccff00' : '#1a1a1a';
        toast.style.color = type === 'success' ? '#1a1a1a' : '#ccff00';
        toast.style.border = type === 'success' ? 'none' : '1px solid #ccff00';
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
        }, 2500);
    }

    // =============================================
    // 2. CART STATE (localStorage)
    // =============================================
    function getCart() {
        return JSON.parse(localStorage.getItem('fitzone_cart') || '[]');
    }
    function addToCart(name, price) {
        const cart = getCart();
        const existing = cart.find(i => i.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, qty: 1 });
        }
        localStorage.setItem('fitzone_cart', JSON.stringify(cart));
        updateCartBadge();
    }
    function updateCartBadge() {
        const cart = getCart();
        const total = cart.reduce((s, i) => s + i.qty, 0);
        document.querySelectorAll('[data-icon="shopping_cart"], .material-symbols-outlined').forEach(el => {
            if (el.innerText.trim() === 'shopping_cart') {
                let badge = el.parentElement.querySelector('.cart-badge');
                if (!badge && total > 0) {
                    badge = document.createElement('span');
                    badge.className = 'cart-badge';
                    badge.style.cssText = `
                        position: absolute; top: -6px; right: -6px;
                        background: #ccff00; color: #1a1a1a; border-radius: 50%;
                        width: 18px; height: 18px; font-size: 10px; font-weight: 700;
                        display: flex; align-items: center; justify-content: center;
                        font-family: 'Inter', sans-serif;
                    `;
                    el.parentElement.style.position = 'relative';
                    el.parentElement.appendChild(badge);
                }
                if (badge) badge.textContent = total;
            }
        });
    }

    updateCartBadge();

    // =============================================
    // 3. LOGIN FORM
    // =============================================
    const loginForm = document.querySelector('form');
    if (loginForm && loginForm.querySelector('input[type="password"]')) {
        loginForm.addEventListener('submit', e => {
            e.preventDefault();
            const email = loginForm.querySelector('input[type="email"]')?.value;
            const pass = loginForm.querySelector('input[type="password"]')?.value;
            if (!email || !pass) {
                showToast('Please fill in all fields', 'info');
                return;
            }
            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => window.location.href = 'index.html', 1500);
        });
    }

    // =============================================
    // 4. NEWSLETTER FORM
    // =============================================
    document.querySelectorAll('input[type="email"]').forEach(input => {
        const btn = input.parentElement.querySelector('button');
        if (btn && !loginForm) {
            btn.addEventListener('click', e => {
                e.preventDefault();
                if (input.value.includes('@')) {
                    showToast('You\'re subscribed to FitZone!', 'success');
                    input.value = '';
                } else {
                    showToast('Enter a valid email address', 'info');
                }
            });
        }
    });

    // =============================================
    // 5. ADD TO CART BUTTONS
    // =============================================
    document.querySelectorAll('button').forEach(btn => {
        const text = btn.innerText.toLowerCase().trim();
        const icon = btn.querySelector('.material-symbols-outlined');
        const iconText = icon ? icon.innerText.trim() : '';

        // Add to Cart
        if (text.includes('add to cart') || (text === '' && iconText === 'shopping_cart' && btn.closest('[class*="absolute"]'))) {
            btn.addEventListener('click', e => {
                e.stopPropagation(); // don't navigate to product page
                const productName = document.querySelector('h1, h4')?.innerText || 'Item';
                const productPrice = document.querySelector('.text-\\[\\#ccff00\\], .text-secondary')?.innerText || '$0';
                addToCart(productName, productPrice);
                showToast('Added to cart!', 'success');
            });
        }

        // Size selection
        if (btn.closest('.grid-cols-4, .grid-cols-3') && ['s', 'm', 'l', 'xl', 'xxl'].includes(text)) {
            btn.addEventListener('click', () => {
                const grid = btn.parentElement;
                grid.querySelectorAll('button').forEach(b => {
                    b.classList.remove('border-[#ccff00]', 'border-2', 'text-[#ccff00]', 'bg-surface-container-high');
                    b.classList.add('border-outline-variant', 'border');
                });
                btn.classList.remove('border-outline-variant', 'border');
                btn.classList.add('border-2', 'border-[#ccff00]', 'text-[#ccff00]', 'bg-surface-container-high');
                showToast(`Size ${text.toUpperCase()} selected`, 'info');
            });
        }

        // Color selection  
        if (btn.classList.contains('rounded-full') && (btn.classList.contains('bg-slate-900') || btn.classList.contains('bg-slate-600') || btn.classList.contains('bg-[#ccff00]'))) {
            btn.addEventListener('click', () => {
                btn.parentElement.querySelectorAll('button').forEach(b => {
                    b.classList.remove('ring-2', 'ring-[#ccff00]');
                    b.classList.add('border-transparent');
                });
                btn.classList.add('ring-2', 'ring-[#ccff00]');
                showToast('Color selected', 'info');
            });
        }

        // Favorite button
        if (iconText === 'favorite') {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                icon.style.color = '#ccff00';
                icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24";
                showToast('Added to favorites!', 'success');
            });
        }

        // Claim promo code
        if (text.includes('claim code') || text.includes('fitzone20')) {
            btn.addEventListener('click', () => {
                showToast('Code FITZONE20 applied — 20% OFF!', 'success');
            });
        }

        // Apply filters
        if (text === 'apply filters') {
            btn.addEventListener('click', () => showToast('Filters applied!', 'success'));
        }

        // Shop Now / Explore
        if (text === 'shop now' || text === 'explore technical gear') {
            btn.addEventListener('click', () => window.location.href = 'products.html');
        }

        // View All Gear
        if (text === 'view all gear') {
            btn.addEventListener('click', () => window.location.href = 'products.html');
        }

        // Google / Apple login
        if (text.includes('google') || text.includes('apple')) {
            btn.addEventListener('click', () => {
                showToast('Redirecting to ' + (text.includes('google') ? 'Google' : 'Apple') + ' Sign In...', 'info');
                setTimeout(() => window.location.href = 'index.html', 1500);
            });
        }

        // Checkout
        if (text === 'checkout' || text.includes('proceed to checkout')) {
            btn.addEventListener('click', () => showToast('Redirecting to checkout...', 'success'));
        }

        // Read All Reviews
        if (text.includes('read all') && text.includes('review')) {
            btn.addEventListener('click', () => showToast('Loading all reviews...', 'info'));
        }

        // Size Guide
        if (text === 'size guide') {
            btn.addEventListener('click', () => showToast('Size Guide: S=34-36" M=38-40" L=42-44" XL=46-48"', 'info'));
        }
    });

    // =============================================
    // 6. ADD_CIRCLE ICON (AI Recommendation)
    // =============================================
    document.querySelectorAll('.material-symbols-outlined').forEach(icon => {
        if (icon.innerText.trim() === 'add_circle') {
            icon.style.cursor = 'pointer';
            icon.addEventListener('click', () => {
                addToCart('Carbon-Knit Hoodie', '$129');
                showToast('Added to cart!', 'success');
            });
        }
    });

    // =============================================
    // 7. LOGIN/SIGNUP TABS
    // =============================================
    const tabs = document.querySelectorAll('.flex.gap-sm button');
    if (tabs.length === 2) {
        tabs.forEach((tab, idx) => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => {
                    t.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-lg');
                    t.classList.add('text-on-surface-variant');
                });
                tab.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-lg');
                tab.classList.remove('text-on-surface-variant');
                showToast(idx === 0 ? 'Login mode' : 'Sign up mode', 'info');
            });
        });
    }

    // =============================================
    // 8. THUMBNAIL IMAGES on product page
    // =============================================
    const thumbs = document.querySelectorAll('.col-span-2 .aspect-square img');
    const mainImg = document.querySelector('.col-span-10 img');
    if (thumbs.length && mainImg) {
        thumbs.forEach(thumb => {
            thumb.parentElement.style.cursor = 'pointer';
            thumb.parentElement.addEventListener('click', () => {
                mainImg.src = thumb.src;
                // highlight selected
                document.querySelectorAll('.col-span-2 .aspect-square').forEach(el => {
                    el.classList.remove('border-[#ccff00]', 'border-2');
                    el.classList.add('border-outline-variant', 'border');
                });
                thumb.parentElement.classList.remove('border-outline-variant', 'border');
                thumb.parentElement.classList.add('border-2', 'border-[#ccff00]');
            });
        });
    }

    // =============================================
    // 9. FOOTER LIST ITEMS (li clicks)
    // =============================================
    document.querySelectorAll('footer li').forEach(li => {
        li.style.cursor = 'pointer';
        li.addEventListener('click', () => {
            const text = li.innerText.toLowerCase();
            if (text === 'men') window.location.href = 'men.html';
            else if (text === 'women') window.location.href = 'women.html';
            else if (text === 'accessories') window.location.href = 'accessories.html';
            else showToast('This page is coming soon!', 'info');
        });
    });

    // =============================================
    // 10. UNLINKED ANCHORS (href="#")
    // =============================================
    document.querySelectorAll('a[href="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            showToast('This feature is coming soon!', 'info');
        });
    });

});
