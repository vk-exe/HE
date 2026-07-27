const navbar = document.getElementById('navbar');
const leavesContainer = document.getElementById('leaves');

// --- 1. Ambient Leaf Generator ---
function createLeaves() {
    const leafCount = 25;
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.classList.add('leaf');
        
        // Random leaf size
        const size = Math.random() * 8 + 6; // 6px to 14px
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;
        
        // Random starting positions
        leaf.style.left = `${Math.random() * 100}vw`;
        leaf.style.top = `${Math.random() * -10}vh`;
        
        // Random opacity and rotation
        leaf.style.opacity = Math.random() * 0.4 + 0.2;
        const duration = Math.random() * 12 + 8; // 8s to 20s
        const delay = Math.random() * -15; // Start instantly
        
        leaf.animate([
            { transform: 'translateY(0) rotate(0deg) translateX(0)', opacity: leaf.style.opacity },
            { transform: `translateY(110vh) rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            delay: delay * 1000,
            iterations: Infinity,
            easing: 'linear'
        });
        
        leavesContainer.appendChild(leaf);
    }
}

// --- 2. Navbar Scroll Styling ---
window.addEventListener('scroll', () => {
    const isHomePage = document.querySelector('.welcome-hero-section') !== null;
    if (window.scrollY > 400) {
        navbar.classList.add('scrolled');
        if (isHomePage) {
            navbar.classList.add('light-nav');
        }
    } else {
        navbar.classList.remove('scrolled');
        if (isHomePage) {
            navbar.classList.remove('light-nav');
        }
    }
});

// --- 3. Parallax Scroll Effect for Outline Texts ---
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const outlineTexts = document.querySelectorAll('.outline-text');
    outlineTexts.forEach((el) => {
        const parentTop = el.parentElement.offsetTop;
        el.style.transform = `translateX(${(scrollY - parentTop) * 0.15}px)`;
    });
});

// --- 4. High-End Bakery Preloader Loading Progress & Bounce Text Helper ---
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const preloaderBar = document.getElementById('preloaderBar');
    const preloaderPercent = document.getElementById('preloaderPercent');
    const preloaderStatusText = document.getElementById('preloaderStatusText');

    if (!preloader) return;

    const statusPhrases = [
        "Warming up the golden ovens...",
        "Fermenting organic sourdough...",
        "Baking fresh muffins & cookies...",
        "Plating fresh melodies! 🥖"
    ];

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 12) + 6;
        if (progress > 100) progress = 100;

        if (preloaderBar) preloaderBar.style.width = `${progress}%`;
        if (preloaderPercent) preloaderPercent.textContent = `${progress}%`;

        if (preloaderStatusText) {
            if (progress > 75) preloaderStatusText.textContent = statusPhrases[3];
            else if (progress > 50) preloaderStatusText.textContent = statusPhrases[2];
            else if (progress > 25) preloaderStatusText.textContent = statusPhrases[1];
        }

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('loaded');
            }, 350);
        }
    }, 70);
}

window.addEventListener('load', () => {
    initPreloader();
    initScrollReveal();
});

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
});

// --- 5. 3D Scroll Interpolation ---
const hero3D = document.getElementById('hero3D');

function update3DPosition() {
    const scrollY = window.scrollY;
    const homeSec = document.getElementById('home');
    const philSec = document.getElementById('philosophy');

    if (!homeSec || !philSec || !hero3D) return;

    const homeTop = homeSec.offsetTop;
    const philTop = philSec.offsetTop;

    const isDesktop = window.innerWidth > 1024;

    if (isDesktop) {
        // Reset/Enable fixed styles
        hero3D.style.position = 'fixed';
        hero3D.style.pointerEvents = 'none';

        if (scrollY <= philTop) {
            // Progress goes from 0 (top of page) to 1 (when Philosophy section is reached)
            const progress = Math.min(Math.max(scrollY / (philTop - homeTop), 0), 1);
            
            // Moves from right (75% left, 50% top) towards the center of the menu showcase area
            const currentLeft = 75 - (progress * 25);
            const currentTop = 50 + (progress * 10);
            const scale = 1 - (progress * 0.3); // Shrinks slightly
            const rotation = progress * 360;
            
            // Fades out as it approaches the Philosophy section
            const opacity = Math.max(1 - (progress * 1.2), 0); // Fades to 0 slightly before reaching the section

            hero3D.style.left = `${currentLeft}%`;
            hero3D.style.top = `${currentTop}%`;
            hero3D.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
            hero3D.style.opacity = opacity;
        } else {
            // Once scrolled past the Philosophy section top, keep it hidden
            hero3D.style.opacity = '0';
        }
    } else {
        // Clean up desktop styles on mobile
        hero3D.style.position = '';
        hero3D.style.left = '';
        hero3D.style.top = '';
        hero3D.style.transform = '';
        hero3D.style.opacity = '';
    }
}

// Listen to scroll and resize events
window.addEventListener('scroll', update3DPosition);
window.addEventListener('resize', update3DPosition);

// --- 6. Interactive Shopping Cart System & Flying Bubble Animation ---
function animateBubbleToCart(sourceElement) {
    const targetCart = document.getElementById('cartBtn') || document.getElementById('cartLink');
    if (!sourceElement || !targetCart) return;

    const sourceRect = sourceElement.getBoundingClientRect();
    const targetRect = targetCart.getBoundingClientRect();

    // Create glowing bakery bubble
    const bubble = document.createElement('div');
    bubble.classList.add('flying-cart-bubble');
    bubble.innerHTML = '🥖';

    // Start position at center of clicked button
    const startX = sourceRect.left + sourceRect.width / 2 - 22;
    const startY = sourceRect.top + sourceRect.height / 2 - 22;

    // Target position at center of cart button
    const targetX = targetRect.left + targetRect.width / 2 - 15;
    const targetY = targetRect.top + targetRect.height / 2 - 15;

    bubble.style.left = `${startX}px`;
    bubble.style.top = `${startY}px`;
    bubble.style.transform = 'scale(1) rotate(0deg)';
    bubble.style.opacity = '1';

    document.body.appendChild(bubble);

    // Trigger smooth curved animation towards cart button
    setTimeout(() => {
        bubble.style.left = `${targetX}px`;
        bubble.style.top = `${targetY}px`;
        bubble.style.transform = 'scale(0.4) rotate(360deg)';
        bubble.style.opacity = '0.6';
    }, 20);

    // Upon arrival at cart icon
    setTimeout(() => {
        bubble.remove();
        // Bounce animation on navbar cart button
        targetCart.classList.remove('cart-bounce-anim');
        void targetCart.offsetWidth; // force reflow
        targetCart.classList.add('cart-bounce-anim');
    }, 750);
}

let cart = [];

const cartDrawer = document.getElementById('cartDrawer');
const cartLink = document.getElementById('cartLink');
const cartBtn = document.getElementById('cartBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartDrawerItems = document.getElementById('cartDrawerItems');
const cartTotalVal = document.getElementById('cartTotalVal');

function toggleCart() {
    cartDrawer.classList.toggle('active');
}

// Open/Close Cart events
if (cartLink) cartLink.addEventListener('click', (e) => { e.preventDefault(); toggleCart(); });
if (cartBtn) cartBtn.addEventListener('click', (e) => { e.preventDefault(); toggleCart(); });
if (cartCloseBtn) cartCloseBtn.addEventListener('click', toggleCart);

// Add to Cart handler (for menu cards)
const setupCartButtons = () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));

            if (name && price) {
                const existingItem = cart.find(item => item.name === name);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ name, price, quantity: 1 });
                }
                updateCartUI();
            }

            // Trigger flying bubble to navbar cart icon
            animateBubbleToCart(btn);

            // Quick button feedback
            const originalText = btn.textContent;
            btn.textContent = 'Added! ✓';
            btn.style.backgroundColor = 'var(--accent)';
            btn.style.color = '#050816';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 1200);
        });
    });
};

setupCartButtons();

// Chaos Coder Proceed to Checkout Animated Handler (Exact TikTok Micro-interaction)
window.animateProceedCheckout = function(btn) {
    if (cart.length === 0) {
        alert("Your cart is empty! Please select a pastry before checking out.");
        return;
    }
    if (!btn || btn.classList.contains('animating') || btn.classList.contains('added')) return;

    // Start Chaos Coder button animation (drop box into cart + cart drives right)
    btn.classList.add('animating');

    // Transition to green Added/Proceeding state
    setTimeout(() => {
        btn.classList.remove('animating');
        btn.classList.add('added');
    }, 750);

    // Trigger Checkout Modal after animation completes
    setTimeout(() => {
        openCheckoutModal();
        btn.classList.remove('added');
    }, 1150);
};

function updateCartUI() {
    // Calculate totals
    let totalItems = 0;
    let totalPrice = 0;
    
    cartDrawerItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartDrawerItems.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 40px;">Your cart is empty.</p>`;
    } else {
        cart.forEach((item, index) => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;
            
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span>₱${(item.price * item.quantity).toLocaleString()}</span>
                </div>
                <div class="cart-item-actions">
                    <button class="cart-qty-btn" onclick="adjustQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="cart-qty-btn" onclick="adjustQty(${index}, 1)">+</button>
                </div>
            `;
            cartDrawerItems.appendChild(itemEl);
        });
    }
    
    // Update labels & buttons
    const badgeText = `🛒 Cart (${totalItems})`;
    if (cartLink) cartLink.textContent = `Cart (${totalItems})`;
    if (cartBtn) cartBtn.textContent = badgeText;
    if (cartTotalVal) cartTotalVal.textContent = `₱${totalPrice.toLocaleString()}`;
    const mobileCartLabel = document.getElementById('mobileCartLabel');
    if (mobileCartLabel) mobileCartLabel.textContent = `Cart (${totalItems})`;
}

// Adjust quantity helper (exposed globally for inline onclick)
window.adjustQty = function(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
};

// --- 7. Checkout and Order Processing System ---
const checkoutModal = document.getElementById('checkoutModal');
const successModal = document.getElementById('successModal');
const checkoutSummary = document.getElementById('checkoutSummary');
const successReceiptContent = document.getElementById('successReceiptContent');

window.openCheckoutModal = function() {
    if (cart.length === 0) {
        alert("Please select a lodging package or service before checking out! Your cart is empty.");
        return;
    }
    
    // Display checkout summary in modal
    let totalItems = 0;
    let totalPrice = 0;
    let summaryHtml = '<div style="margin-bottom: 15px;"><strong>Order Summary:</strong></div>';
    
    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
        summaryHtml += `
            <div style="display: flex; justify-content: space-between; font-size: 0.95rem; margin-bottom: 5px;">
                <span>${item.name} (x${item.quantity})</span>
                <span>₱${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `;
    });
    
    summaryHtml += `
        <div style="display: flex; justify-content: space-between; font-weight: 800; border-top: 1px dashed var(--border-glass); padding-top: 10px; margin-top: 10px; font-size: 1.1rem; color: var(--accent);">
            <span>Total Price:</span>
            <span>₱${totalPrice.toLocaleString()}</span>
        </div>
    `;
    
    if (checkoutSummary) checkoutSummary.innerHTML = summaryHtml;
    if (checkoutModal) checkoutModal.classList.add('active');
};

window.closeCheckoutModal = function() {
    if (checkoutModal) checkoutModal.classList.remove('active');
};

window.closeSuccessModal = function() {
    if (successModal) successModal.classList.remove('active');
};

window.submitOrder = function(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('customerName');
    const sectionInput = document.getElementById('customerSection');
    
    if (!nameInput || !sectionInput || !nameInput.value.trim() || !sectionInput.value.trim()) {
        alert("Please enter your name and section to complete your booking!");
        return;
    }
    
    const customerName = nameInput.value.trim();
    const customerSection = sectionInput.value.trim();
    
    // Calculate total price
    let totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderId = 'SH-' + Date.now().toString().slice(-6);
    const orderDate = new Date().toLocaleString();
    
    // Create order object
    const newOrder = {
        id: orderId,
        name: customerName,
        section: customerSection,
        items: [...cart],
        total: totalPrice,
        date: orderDate
    };
    
    // Save to localStorage
    let orders = JSON.parse(localStorage.getItem('sylvan_orders') || '[]');
    orders.push(newOrder);
    localStorage.setItem('sylvan_orders', JSON.stringify(orders));
    
    // Populate success receipt modal
    let receiptHtml = `
        <div class="printable-receipt-box">
            <div class="receipt-header-branding" style="text-align: center; margin-bottom: 15px;">
                <div style="font-size: 1.3rem; font-weight: 800; color: var(--accent); letter-spacing: 1px;">DOUGH RE MI BAKERY</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">Official Purchase Receipt</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 6px;">Reference ID: <strong>${orderId}</strong></div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Date: ${orderDate}</div>
            </div>
            <div style="border-top: 1px dashed var(--border-glass); border-bottom: 1px dashed var(--border-glass); padding: 10px 0; margin-bottom: 15px;">
                <div style="font-size: 0.95rem; color: var(--text-light);"><strong>Customer Name:</strong> ${customerName}</div>
                <div style="font-size: 0.95rem; color: var(--text-light); margin-top: 4px;"><strong>Section:</strong> ${customerSection}</div>
            </div>
            <div style="margin-bottom: 15px;">
                <div style="font-weight: 700; margin-bottom: 8px; font-size: 0.85rem; text-transform: uppercase; color: var(--text-muted); letter-spacing: 1px;">Items Ordered</div>
                ${cart.map(item => `
                    <div style="display: flex; justify-content: space-between; font-size: 0.95rem; margin-bottom: 6px; color: var(--text-light);">
                        <span>${item.name} <strong style="color: var(--accent);">(x${item.quantity})</strong></span>
                        <span>₱${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                `).join('')}
            </div>
            <div style="border-top: 2px solid var(--border-glass); padding-top: 12px; display: flex; justify-content: space-between; font-weight: 800; font-size: 1.2rem; color: var(--accent);">
                <span>Total Amount:</span>
                <span>₱${totalPrice.toLocaleString()}</span>
            </div>
            <div class="print-only-footer" style="text-align: center; margin-top: 20px; font-size: 0.8rem; color: var(--text-muted); border-top: 1px dashed var(--border-glass); padding-top: 12px;">
                <div>Thank you for choosing Dough Re Mi Bakery! 🥖</div>
            </div>
        </div>
    `;
    
    if (successReceiptContent) successReceiptContent.innerHTML = receiptHtml;
    
    // Reset Cart & inputs
    cart = [];
    updateCartUI();
    nameInput.value = '';
    sectionInput.value = '';
    
    // Toggle Modals
    if (checkoutModal) checkoutModal.classList.remove('active');
    if (cartDrawer) cartDrawer.classList.remove('active');
    if (successModal) successModal.classList.add('active');
};

// Global Print Handler for Receipts
window.printReceipt = function() {
    const receiptContent = document.getElementById('successReceiptContent');
    if (!receiptContent) {
        window.print();
        return;
    }
    
    let printArea = document.getElementById('printableArea');
    if (!printArea) {
        printArea = document.createElement('div');
        printArea.id = 'printableArea';
        document.body.appendChild(printArea);
    }
    
    printArea.innerHTML = receiptContent.innerHTML;
    
    setTimeout(() => {
        window.print();
    }, 150);
};

// Add Admin panel link dynamically to the nav links
const addAdminLink = () => {
    const navLinksList = document.querySelectorAll('.nav-links');
    navLinksList.forEach(list => {
        // Check if Admin link already exists
        if (!list.querySelector('a[href="admin.html"]')) {
            const adminLi = document.createElement('li');
            adminLi.innerHTML = `<a href="admin.html">Admin</a>`;
            list.appendChild(adminLi);
        }
    });
};

// --- 8. Mouse Follower / Cursor Glow ---
const addMouseFollower = () => {
    const cursorGlow = document.createElement('div');
    cursorGlow.id = 'cursor-glow';
    Object.assign(cursorGlow.style, {
        position: 'fixed',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: '2',
        transform: 'translate(-50%, -50%)',
        left: '-500px',
        top: '-500px',
        transition: 'transform 0.1s ease-out'
    });
    document.body.appendChild(cursorGlow);

    window.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });
};

// --- 9. Premium Resort Interactive Sanctuary Slider ---
const initResortSlider = () => {
    const resortDatabase = [
        {
            name: "CHEESE MUFFIN",
            price: "₱35",
            image: "751751740_1371799241802901_2433172683683454848_n.jpg",
            categoryIndex: 0,
            featuredImg: "753336836_2213716952793886_3341495422125572258_n.jpg",
            featuredName: "Chocolate Banana Bread",
            featuredDesc: "Moist, rich cocoa banana bread loaf with dark chocolate chips and organic bananas."
        },
        {
            name: "CHOCOLATE BANANA BREAD",
            price: "₱40",
            image: "753336836_2213716952793886_3341495422125572258_n.jpg",
            categoryIndex: 1,
            featuredImg: "videoframe_5208.png",
            featuredName: "Gooey Chocolate Cookie",
            featuredDesc: "Gourmet chocolate chip cookies with a soft, molten melted chocolate center that stretches with every bite."
        },
        {
            name: "GOOEY COOKIES",
            price: "₱40",
            image: "videoframe_5208.png",
            categoryIndex: 2,
            featuredImg: "751751740_1371799241802901_2433172683683454848_n.jpg",
            featuredName: "Cheese Muffin",
            featuredDesc: "Light, fluffy bakery muffin packed with premium cheddar cheese, baked to golden perfection."
        }
    ];

    let currentIndex = 0; // Start with Canopy Suite

    const activeName = document.getElementById('activeProductName');
    const activePrice = document.getElementById('activeProductPrice');
    const activeImg = document.getElementById('activeProductImg');
    const prevBtn = document.getElementById('prevProductBtn');
    const nextBtn = document.getElementById('nextProductBtn');
    const orderBtn = document.getElementById('centerOrderBtn');

    const featuredImg = document.getElementById('featuredProductImg');
    const featuredName = document.getElementById('featuredProductName');
    const featuredDesc = document.getElementById('featuredProductDesc');

    const categories = document.querySelectorAll('#restCategories .rest-category-item');
    const quickItems = document.querySelectorAll('.rest-quick-item');

    if (!activeImg) return;

    // Add styles for transition
    activeImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    const updateProduct = (index) => {
        currentIndex = (index + resortDatabase.length) % resortDatabase.length;
        const item = resortDatabase[currentIndex];

        activeImg.style.opacity = '0';
        activeImg.style.transform = 'scale(0.9) rotate(-3deg)';

        setTimeout(() => {
            if (activeName) activeName.innerHTML = item.name.replace(" ", "<br>");
            if (activePrice) activePrice.textContent = item.price;
            activeImg.src = item.image;
            activeImg.alt = item.name;

            if (orderBtn) {
                orderBtn.setAttribute('data-name', item.name);
                orderBtn.setAttribute('data-price', item.price.replace('₱', '').replace(',', ''));
            }

            if (featuredImg) featuredImg.src = item.featuredImg;
            if (featuredName) featuredName.textContent = item.featuredName;
            if (featuredDesc) featuredDesc.textContent = item.featuredDesc;

            categories.forEach((cat, idx) => {
                if (idx === item.categoryIndex) {
                    cat.classList.add('active');
                } else {
                    cat.classList.remove('active');
                }
            });

            activeImg.style.opacity = '1';
            activeImg.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => updateProduct(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => updateProduct(currentIndex + 1));

    categories.forEach((cat, index) => {
        cat.addEventListener('click', (e) => {
            e.preventDefault();
            updateProduct(index);
            categories.forEach(c => c.classList.remove('active'));
            cat.classList.add('active');
        });
    });

    quickItems.forEach(item => {
        item.addEventListener('click', () => {
            const itemId = parseInt(item.getAttribute('data-id'));
            updateProduct(itemId);
        });
    });

    updateProduct(0);
};

// --- 10. Hero Pastries Background Slideshow ---
let heroBgIndex = 0;
window.switchHeroBg = function(index) {
    const slides = document.querySelectorAll('.hero-bg-slide');
    const chips = document.querySelectorAll('.hero-pastry-chip');
    if (slides.length === 0) return;
    
    heroBgIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
        if (idx === heroBgIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    chips.forEach((chip, idx) => {
        if (idx === heroBgIndex) {
            chip.style.borderColor = 'var(--accent)';
            chip.style.background = 'rgba(0, 255, 163, 0.35)';
        } else {
            chip.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            chip.style.background = 'rgba(255, 255, 255, 0.15)';
        }
    });
};

// Automatic hero background slideshow timer (cycles through 3 pastries every 4.5s)
setInterval(() => {
    const slides = document.querySelectorAll('.hero-bg-slide');
    if (slides.length > 0) {
        heroBgIndex = (heroBgIndex + 1) % slides.length;
        window.switchHeroBg(heroBgIndex);
    }
}, 4500);

// Initialize
createLeaves();
update3DPosition();
addAdminLink();
addMouseFollower();
initResortSlider();

// --- 11. Live Search & Category Filter for Menu Page ---
window.filterCategory = function(category, btnElement) {
    const tabs = document.querySelectorAll('.filter-tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    const cards = document.querySelectorAll('#menuShowcaseGrid .showcase-card');
    cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
};

window.filterMenuItems = function() {
    const query = document.getElementById('menuSearchInput') ? document.getElementById('menuSearchInput').value.toLowerCase().trim() : '';
    const cards = document.querySelectorAll('#menuShowcaseGrid .showcase-card');
    cards.forEach(card => {
        const name = card.getAttribute('data-name') || '';
        const text = card.textContent.toLowerCase();
        if (name.includes(query) || text.includes(query)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
};

// --- 12. Interactive Pastry Dragging, Cursor Sparkles & 3D Tilt System ---
function initDraggablePastries() {
    const cards = document.querySelectorAll('.draggable-pastry-card');
    const board = document.getElementById('playgroundBoard');
    if (!board || cards.length === 0) return;

    cards.forEach(card => {
        let isDragging = false;
        let startX, startY, initialLeft, initialTop;

        const onStart = (e) => {
            if (e.target.tagName.toLowerCase() === 'button') return;
            isDragging = true;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            startX = clientX;
            startY = clientY;
            initialLeft = card.offsetLeft;
            initialTop = card.offsetTop;
            card.style.zIndex = '100';
        };

        const onMove = (e) => {
            if (!isDragging) return;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            const dx = clientX - startX;
            const dy = clientY - startY;

            let newLeft = initialLeft + dx;
            let newTop = initialTop + dy;

            const maxLeft = board.clientWidth - card.clientWidth;
            const maxTop = board.clientHeight - card.clientHeight;

            newLeft = Math.max(0, Math.min(newLeft, maxLeft));
            newTop = Math.max(0, Math.min(newTop, maxTop));

            card.style.left = `${newLeft}px`;
            card.style.top = `${newTop}px`;
        };

        const onEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            card.style.zIndex = '10';
        };

        card.addEventListener('mousedown', onStart);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);

        card.addEventListener('touchstart', onStart, { passive: true });
        window.addEventListener('touchmove', onMove, { passive: true });
        window.addEventListener('touchend', onEnd);
    });
}

function initCursorSparkles() {
    const sparkles = ['✨', '🥖', '🥐', '🧁', '🍪'];
    let lastTime = 0;

    window.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < 120) return;
        lastTime = now;

        const el = document.createElement('div');
        el.className = 'cursor-sparkle';
        el.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        el.style.left = `${e.clientX}px`;
        el.style.top = `${e.clientY}px`;

        const tx = (Math.random() - 0.5) * 60;
        const ty = -30 - Math.random() * 40;
        el.style.setProperty('--tx', `${tx}px`);
        el.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1200);
    });
}

function init3DTiltCards() {
    const tiltCards = document.querySelectorAll('.showcase-card, .feature-box-card, .rest-featured-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initDraggablePastries();
    initCursorSparkles();
    init3DTiltCards();
});