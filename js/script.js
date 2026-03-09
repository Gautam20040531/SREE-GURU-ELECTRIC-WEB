/* ============================================================
   SREE GURU ELECTRIC — Main JavaScript
   Full eCommerce Functionality
   ============================================================ */

// ======================== GLOBAL STATE ========================
const APP = {
    products: [],
    cart: JSON.parse(localStorage.getItem('sge_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('sge_wishlist')) || [],
    user: JSON.parse(localStorage.getItem('sge_user')) || null,
    currentSlide: 0,
    slideInterval: null,
    filterCategory: 'all',
    sortBy: 'default'
};

// ======================== UTILITY FUNCTIONS ========================

/** Format price in INR */
function formatPrice(price) {
    return '₹' + Number(price).toLocaleString('en-IN');
}

/** Calculate discounted price */
function getDiscountedPrice(price, discount) {
    return Math.round(price - (price * discount / 100));
}

/** Generate star rating HTML */
function generateStars(rating) {
    let html = '';
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
    if (hasHalf) html += '<i class="fas fa-star-half-alt half"></i>';
    const empty = 5 - full - (hasHalf ? 1 : 0);
    for (let i = 0; i < empty; i++) html += '<i class="far fa-star empty"></i>';
    return html;
}

/** Show toast notification */
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="${icons[type]}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/** Save cart to localStorage */
function saveCart() {
    localStorage.setItem('sge_cart', JSON.stringify(APP.cart));
    updateCartCount();
}

/** Save wishlist to localStorage */
function saveWishlist() {
    localStorage.setItem('sge_wishlist', JSON.stringify(APP.wishlist));
}

/** Update cart count badge */
function updateCartCount() {
    const count = APP.cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('#cartCount, .mobile-cart-count').forEach(el => {
        el.textContent = count;
    });
}

// ======================== API FUNCTIONS ========================

/** Fetch all products from Table API */
async function fetchProducts() {
    try {
        const response = await fetch('tables/products?limit=100');
        const result = await response.json();
        APP.products = result.data || [];
        return APP.products;
    } catch (err) {
        console.error('Error fetching products:', err);
        // Fallback demo data if API fails
        APP.products = getDemoProducts();
        return APP.products;
    }
}

/** Fetch users */
async function fetchUsers() {
    try {
        const response = await fetch('tables/users?limit=100');
        const result = await response.json();
        return result.data || [];
    } catch (err) {
        console.error('Error fetching users:', err);
        return [];
    }
}

/** Create order */
async function createOrder(orderData) {
    try {
        const response = await fetch('tables/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        return await response.json();
    } catch (err) {
        console.error('Error creating order:', err);
        return null;
    }
}

/** Register user */
async function registerUser(userData) {
    try {
        const response = await fetch('tables/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await response.json();
    } catch (err) {
        console.error('Error registering user:', err);
        return null;
    }
}

/** Demo products fallback */
function getDemoProducts() {
    return [
        { id: 'demo1', name: 'Havells Stealth Air 1200mm', brand: 'Havells', category: 'Ceiling Fans', price: 3299, discount: 15, rating: 4.5, reviews: 234, stock: 25, featured: true, image: 'https://cdn-icons-png.flaticon.com/512/3003/3003984.png', description: 'Premium BLDC ceiling fan with remote control' },
        { id: 'demo2', name: 'Philips Stellar Bright 20W LED', brand: 'Philips', category: 'LED Lights', price: 399, discount: 30, rating: 4.6, reviews: 567, stock: 100, featured: true, image: 'https://cdn-icons-png.flaticon.com/512/702/702797.png', description: '20W high lumen LED bulb, 6500K cool daylight' },
        { id: 'demo3', name: 'Legrand Mylinc 6M Switch Board', brand: 'Legrand', category: 'Switches & Boards', price: 899, discount: 10, rating: 4.6, reviews: 267, stock: 50, featured: true, image: 'https://cdn-icons-png.flaticon.com/512/2933/2933245.png', description: 'Premium modular switch with indicator' },
        { id: 'demo4', name: 'Realme TechLife Smart Watch', brand: 'Realme', category: 'Electronics Gadgets', price: 3999, discount: 30, rating: 4.4, reviews: 678, stock: 30, featured: true, image: 'https://cdn-icons-png.flaticon.com/512/2972/2972531.png', description: '1.43" AMOLED display, SpO2, 14-day battery' },
    ];
}

// ======================== PRELOADER ========================
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.add('hidden');
    }, 1200);
});

// ======================== INITIALIZATION ========================
document.addEventListener('DOMContentLoaded', async () => {
    // Load products
    await fetchProducts();
    
    // Initialize components
    initNavbar();
    initHeroSlider();
    initSearch();
    initCategories();
    renderFeaturedProducts();
    renderAllProducts();
    initFilters();
    initScrollAnimations();
    updateCartCount();
    updateAuthUI();
});

// ======================== NAVBAR ========================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileNav = document.getElementById('mobileNav');
    const categoryToggle = document.getElementById('categoryToggle');
    const categoryDropdown = document.getElementById('categoryDropdown');
    const userToggle = document.getElementById('userToggle');
    const userDropdown = document.getElementById('userDropdown');
    const scrollTop = document.getElementById('scrollTop');

    // Scroll effects
    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
        if (scrollTop) {
            scrollTop.classList.toggle('visible', window.scrollY > 400);
        }
    });

    // Scroll to top
    if (scrollTop) {
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Mobile toggle
    if (mobileToggle && mobileNav) {
        mobileToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.className = mobileNav.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
        });
    }

    // Category dropdown
    if (categoryToggle && categoryDropdown) {
        categoryToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            categoryDropdown.classList.toggle('active');
            if (userDropdown) userDropdown.classList.remove('active');
        });
    }

    // User dropdown
    if (userToggle && userDropdown) {
        userToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
            if (categoryDropdown) categoryDropdown.classList.remove('active');
        });
    }

    // Close dropdowns on outside click
    document.addEventListener('click', () => {
        if (categoryDropdown) categoryDropdown.classList.remove('active');
        if (userDropdown) userDropdown.classList.remove('active');
    });

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            APP.user = null;
            localStorage.removeItem('sge_user');
            updateAuthUI();
            showToast('Logged out successfully');
            setTimeout(() => window.location.href = 'index.html', 500);
        });
    }
}

/** Update authentication UI */
function updateAuthUI() {
    const loggedOut = document.getElementById('loggedOutMenu');
    const loggedIn = document.getElementById('loggedInMenu');
    const userName = document.getElementById('userName');
    const dashboardLink = document.getElementById('dashboardLink');
    const mobileLoginLink = document.querySelector('.mobile-login-link');

    if (APP.user) {
        if (loggedOut) loggedOut.style.display = 'none';
        if (loggedIn) loggedIn.style.display = 'block';
        if (userName) userName.textContent = APP.user.name;
        if (dashboardLink) dashboardLink.style.display = APP.user.role === 'admin' ? 'flex' : 'none';
        if (mobileLoginLink) {
            mobileLoginLink.innerHTML = `<i class="fas fa-user"></i> ${APP.user.name}`;
            mobileLoginLink.href = '#';
        }
    } else {
        if (loggedOut) loggedOut.style.display = 'block';
        if (loggedIn) loggedIn.style.display = 'none';
    }
}

// ======================== HERO SLIDER ========================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    
    if (!slides.length) return;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        APP.currentSlide = index;
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function nextSlide() {
        goToSlide((APP.currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        goToSlide((APP.currentSlide - 1 + slides.length) % slides.length);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.slide));
            resetAutoSlide();
        });
    });

    function resetAutoSlide() {
        clearInterval(APP.slideInterval);
        APP.slideInterval = setInterval(nextSlide, 5000);
    }

    APP.slideInterval = setInterval(nextSlide, 5000);
}

// ======================== SEARCH ========================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const mobileSearchInput = document.getElementById('mobileSearchInput');

    function handleSearch(query) {
        if (!query || query.length < 2) {
            if (searchResults) searchResults.classList.remove('active');
            return;
        }

        const filtered = APP.products.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 6);

        if (!searchResults) return;

        if (filtered.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item"><span style="color:var(--grey-500)">No products found</span></div>';
        } else {
            searchResults.innerHTML = filtered.map(p => `
                <div class="search-result-item" onclick="openProductModal('${p.id}')">
                    <img src="${p.image}" alt="${p.name}">
                    <div class="search-result-info">
                        <h4>${p.name}</h4>
                        <span>${formatPrice(getDiscountedPrice(p.price, p.discount))}</span>
                    </div>
                </div>
            `).join('');
        }

        searchResults.classList.add('active');
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
        searchInput.addEventListener('focus', (e) => {
            if (e.target.value.length >= 2) handleSearch(e.target.value);
        });
    }

    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (query.length >= 2) {
                // Filter and scroll to products
                APP.filterCategory = 'all';
                renderAllProducts(query);
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Close search results on outside click
    document.addEventListener('click', (e) => {
        if (searchResults && !e.target.closest('.search-wrapper')) {
            searchResults.classList.remove('active');
        }
    });
}

// ======================== CATEGORIES ========================
function initCategories() {
    // Category cards click
    document.querySelectorAll('.category-card, [data-category]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const category = el.dataset.category;
            if (category) {
                filterByCategory(category);
            }
        });
    });
}

function filterByCategory(category) {
    APP.filterCategory = category;
    
    // Update filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.filter === category);
    });

    renderAllProducts();
    
    // Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Close mobile nav
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) mobileNav.classList.remove('active');
}

// ======================== RENDER PRODUCTS ========================

/** Create product card HTML */
function createProductCard(product) {
    const discountedPrice = getDiscountedPrice(product.price, product.discount);
    const savings = product.price - discountedPrice;
    const isWishlisted = APP.wishlist.includes(product.id);

    return `
        <div class="product-card fade-in" data-id="${product.id}">
            <div class="product-card-image" onclick="openProductModal('${product.id}')">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.discount > 0 ? `<span class="product-badge">${product.discount}% OFF</span>` : ''}
                <button class="product-wishlist ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist('${product.id}', this)">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="product-card-body">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    <div class="product-stars">${generateStars(product.rating)}</div>
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price-row">
                    <span class="product-price">${formatPrice(discountedPrice)}</span>
                    ${product.discount > 0 ? `<span class="product-original-price">${formatPrice(product.price)}</span>` : ''}
                </div>
                <button class="product-add-cart" onclick="addToCart('${product.id}')">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

/** Render featured products */
function renderFeaturedProducts() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;

    const featured = APP.products.filter(p => p.featured);
    if (featured.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:var(--grey-500);">Loading products...</p>';
        return;
    }

    grid.innerHTML = featured.slice(0, 8).map(p => createProductCard(p)).join('');
    
    // Trigger fade-in animations
    requestAnimationFrame(() => {
        grid.querySelectorAll('.fade-in').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 80);
        });
    });
}

/** Render all products (with filtering and sorting) */
function renderAllProducts(searchQuery = '') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    let products = [...APP.products];

    // Filter by category
    if (APP.filterCategory && APP.filterCategory !== 'all') {
        products = products.filter(p => p.category === APP.filterCategory);
    }

    // Filter by search
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    }

    // Sort
    switch (APP.sortBy) {
        case 'price-low':
            products.sort((a, b) => getDiscountedPrice(a.price, a.discount) - getDiscountedPrice(b.price, b.discount));
            break;
        case 'price-high':
            products.sort((a, b) => getDiscountedPrice(b.price, b.discount) - getDiscountedPrice(a.price, a.discount));
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
        case 'discount':
            products.sort((a, b) => b.discount - a.discount);
            break;
    }

    if (products.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:60px 20px;">
                <i class="fas fa-search" style="font-size:48px; color:var(--grey-300); margin-bottom:16px; display:block;"></i>
                <h3 style="color:var(--grey-600); margin-bottom:8px;">No products found</h3>
                <p style="color:var(--grey-500);">Try a different category or search term</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = products.map(p => createProductCard(p)).join('');
    
    // Trigger fade-in animations
    requestAnimationFrame(() => {
        grid.querySelectorAll('.fade-in').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 60);
        });
    });
}

// ======================== FILTERS ========================
function initFilters() {
    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            APP.filterCategory = tab.dataset.filter;
            renderAllProducts();
        });
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            APP.sortBy = e.target.value;
            renderAllProducts();
        });
    }
}

// ======================== PRODUCT MODAL ========================
function openProductModal(productId) {
    const product = APP.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    if (!modal) return;

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalBrand').textContent = product.brand;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;

    const discountedPrice = getDiscountedPrice(product.price, product.discount);
    document.getElementById('modalPrice').textContent = formatPrice(discountedPrice);
    document.getElementById('modalOriginal').textContent = formatPrice(product.price);
    document.getElementById('modalSave').textContent = `Save ${formatPrice(product.price - discountedPrice)}`;
    document.getElementById('modalDiscount').textContent = `${product.discount}% OFF`;

    const ratingEl = document.getElementById('modalRating');
    ratingEl.innerHTML = `<span class="stars">${generateStars(product.rating)}</span> <span>${product.rating} (${product.reviews} reviews)</span>`;

    const stockEl = document.getElementById('modalStock');
    if (product.stock > 20) {
        stockEl.className = 'modal-stock in-stock';
        stockEl.textContent = '✓ In Stock';
    } else if (product.stock > 0) {
        stockEl.className = 'modal-stock low-stock';
        stockEl.textContent = `⚠ Only ${product.stock} left in stock`;
    } else {
        stockEl.className = 'modal-stock out-stock';
        stockEl.textContent = '✗ Out of Stock';
    }

    // Add to cart from modal
    document.getElementById('modalAddCart').onclick = () => {
        addToCart(productId);
        modal.classList.remove('active');
    };

    // Buy now from modal
    document.getElementById('modalBuyNow').onclick = () => {
        addToCart(productId);
        modal.classList.remove('active');
        window.location.href = 'cart.html';
    };

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Close modal
    document.getElementById('modalClose').onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ======================== CART OPERATIONS ========================

/** Add product to cart */
function addToCart(productId) {
    const product = APP.products.find(p => p.id === productId);
    if (!product) return;

    const existing = APP.cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        APP.cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            discount: product.discount,
            image: product.image,
            qty: 1
        });
    }

    saveCart();
    showToast(`${product.name} added to cart`, 'success');
}

/** Remove product from cart */
function removeFromCart(productId) {
    APP.cart = APP.cart.filter(item => item.id !== productId);
    saveCart();
    showToast('Item removed from cart', 'warning');
}

/** Update cart item quantity */
function updateCartQty(productId, delta) {
    const item = APP.cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
}

// ======================== WISHLIST ========================
function toggleWishlist(productId, btn) {
    const index = APP.wishlist.indexOf(productId);
    if (index > -1) {
        APP.wishlist.splice(index, 1);
        if (btn) {
            btn.classList.remove('active');
            btn.querySelector('i').className = 'far fa-heart';
        }
        showToast('Removed from wishlist', 'warning');
    } else {
        APP.wishlist.push(productId);
        if (btn) {
            btn.classList.add('active');
            btn.querySelector('i').className = 'fas fa-heart';
        }
        showToast('Added to wishlist', 'success');
    }
    saveWishlist();
}

// ======================== SCROLL ANIMATIONS ========================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.category-card, .trust-item, .promo-card').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// ======================== CART PAGE FUNCTIONS ========================

/** Render cart page */
function renderCartPage() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const cartHeader = document.querySelector('.cart-header span');

    if (!cartItems) return;

    if (APP.cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <a href="index.html" class="btn btn-primary"><i class="fas fa-arrow-left"></i> Continue Shopping</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        if (cartHeader) cartHeader.textContent = '0 items';
        return;
    }

    if (cartHeader) cartHeader.textContent = `${APP.cart.reduce((s, i) => s + i.qty, 0)} items`;

    cartItems.innerHTML = APP.cart.map(item => {
        const discounted = getDiscountedPrice(item.price, item.discount);
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-brand">${item.brand}</div>
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">
                        ${formatPrice(discounted)}
                        ${item.discount > 0 ? `<span class="original">${formatPrice(item.price)}</span>` : ''}
                    </div>
                    <div class="cart-item-controls">
                        <div class="qty-control">
                            <button class="qty-btn" onclick="changeQty('${item.id}', -1)"><i class="fas fa-minus"></i></button>
                            <span class="qty-display">${item.qty}</span>
                            <button class="qty-btn" onclick="changeQty('${item.id}', 1)"><i class="fas fa-plus"></i></button>
                        </div>
                        <button class="remove-btn" onclick="removeItem('${item.id}')">
                            <i class="fas fa-trash-alt"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Update summary
    updateCartSummary();
}

function changeQty(id, delta) {
    updateCartQty(id, delta);
    renderCartPage();
}

function removeItem(id) {
    removeFromCart(id);
    renderCartPage();
}

function updateCartSummary() {
    const subtotalEl = document.getElementById('summarySubtotal');
    const discountEl = document.getElementById('summaryDiscount');
    const gstEl = document.getElementById('summaryGST');
    const totalEl = document.getElementById('summaryTotal');

    if (!subtotalEl) return;

    let subtotal = 0;
    let totalDiscount = 0;

    APP.cart.forEach(item => {
        subtotal += item.price * item.qty;
        totalDiscount += (item.price * item.discount / 100) * item.qty;
    });

    const afterDiscount = subtotal - totalDiscount;
    const gst = Math.round(afterDiscount * 0.18);
    const total = afterDiscount + gst;

    subtotalEl.textContent = formatPrice(subtotal);
    discountEl.textContent = `- ${formatPrice(Math.round(totalDiscount))}`;
    gstEl.textContent = formatPrice(gst);
    totalEl.textContent = formatPrice(total);
}

// ======================== CHECKOUT FUNCTIONS ========================

function renderCheckoutPage() {
    const orderItems = document.getElementById('orderItems');
    if (!orderItems) return;

    orderItems.innerHTML = APP.cart.map(item => {
        const discounted = getDiscountedPrice(item.price, item.discount);
        return `
            <div class="order-item">
                <div class="order-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="order-item-info">
                    <h4>${item.name}</h4>
                    <span>Qty: ${item.qty}</span>
                </div>
                <div class="order-item-price">${formatPrice(discounted * item.qty)}</div>
            </div>
        `;
    }).join('');

    updateCheckoutSummary();
    initPaymentOptions();
}

function updateCheckoutSummary() {
    const subtotalEl = document.getElementById('checkoutSubtotal');
    const gstEl = document.getElementById('checkoutGST');
    const totalEl = document.getElementById('checkoutTotal');

    if (!subtotalEl) return;

    let total = 0;
    APP.cart.forEach(item => {
        total += getDiscountedPrice(item.price, item.discount) * item.qty;
    });

    const gst = Math.round(total * 0.18);
    subtotalEl.textContent = formatPrice(total);
    gstEl.textContent = formatPrice(gst);
    totalEl.textContent = formatPrice(total + gst);
}

function initPaymentOptions() {
    document.querySelectorAll('.payment-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
        });
    });
}

/** Place order */
async function placeOrder(e) {
    e.preventDefault();

    const name = document.getElementById('checkoutName')?.value;
    const email = document.getElementById('checkoutEmail')?.value;
    const phone = document.getElementById('checkoutPhone')?.value;
    const address = document.getElementById('checkoutAddress')?.value;
    const city = document.getElementById('checkoutCity')?.value;
    const pin = document.getElementById('checkoutPin')?.value;

    if (!name || !email || !phone || !address || !city || !pin) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    const activePayment = document.querySelector('.payment-option.active');
    const paymentMethod = activePayment?.dataset.method || 'COD';

    let total = 0;
    APP.cart.forEach(item => {
        total += getDiscountedPrice(item.price, item.discount) * item.qty;
    });
    const gst = Math.round(total * 0.18);

    const orderData = {
        user_id: APP.user?.id || 'guest',
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        address: `${address}, ${city} - ${pin}`,
        items: JSON.stringify(APP.cart),
        subtotal: total,
        gst: gst,
        total: total + gst,
        payment_method: paymentMethod,
        status: 'Pending'
    };

    const order = await createOrder(orderData);

    // Clear cart
    APP.cart = [];
    saveCart();

    // Show success
    showOrderSuccess(order?.id || 'SGE' + Date.now());
}

function showOrderSuccess(orderId) {
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
        <div class="success-card">
            <div class="success-icon">
                <i class="fas fa-check"></i>
            </div>
            <h2>Order Placed Successfully! 🎉</h2>
            <p>Thank you for shopping with SREE GURU ELECTRIC. Your order is being processed.</p>
            <div class="order-id">Order ID: #${orderId.slice(-8).toUpperCase()}</div>
            <a href="index.html" class="btn btn-primary" style="width:100%; justify-content:center;">
                <i class="fas fa-home"></i> Back to Home
            </a>
        </div>
    `;
    document.body.appendChild(overlay);
}

// ======================== AUTH FUNCTIONS ========================

/** Handle login */
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;

    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        const users = await fetchUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            if (user.blocked) {
                showToast('Your account has been blocked', 'error');
                return;
            }
            APP.user = { id: user.id, name: user.name, email: user.email, role: user.role };
            localStorage.setItem('sge_user', JSON.stringify(APP.user));
            showToast(`Welcome back, ${user.name}!`, 'success');
            setTimeout(() => {
                window.location.href = user.role === 'admin' ? 'dashboard.html' : 'index.html';
            }, 800);
        } else {
            showToast('Invalid email or password', 'error');
        }
    } catch (err) {
        showToast('Login failed. Please try again.', 'error');
    }
}

/** Handle registration */
async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName')?.value;
    const email = document.getElementById('regEmail')?.value;
    const phone = document.getElementById('regPhone')?.value;
    const password = document.getElementById('regPassword')?.value;
    const confirm = document.getElementById('regConfirm')?.value;

    if (!name || !email || !phone || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    if (password !== confirm) {
        showToast('Passwords do not match', 'error');
        return;
    }

    // Check if email exists
    const users = await fetchUsers();
    if (users.find(u => u.email === email)) {
        showToast('Email already registered', 'error');
        return;
    }

    const userData = {
        name,
        email,
        phone,
        password,
        role: 'customer',
        blocked: false,
        address: ''
    };

    const result = await registerUser(userData);
    if (result) {
        showToast('Registration successful! Please login.', 'success');
        setTimeout(() => window.location.href = 'login.html', 1000);
    } else {
        showToast('Registration failed. Please try again.', 'error');
    }
}
