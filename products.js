// Products JavaScript for Bare Face Beauty
// Shopping cart functionality and product management

// Bare Face Beauty Product Catalog
const PRODUCTS = [
    {
        id: 1,
        name: "Glymed+ Vitamin E Cream",
        category: "skincare",
        price: 48.00,
        image: "assets/products/glymed-vitamin-e-cream.jpeg",
        description: "Step 3 Balance - Nourishing vitamin E cream that hydrates and protects the skin while providing antioxidant benefits.",
        ingredients: [
            "Vitamin E (Tocopherol)",
            "Aqua (Water)",
            "Glycerin",
            "Caprylic/Capric Triglyceride",
            "Cetearyl Alcohol",
            "Shea Butter",
            "Dimethicone",
            "Phenoxyethanol"
        ],
        benefits: [
            "Antioxidant protection",
            "Deep hydration",
            "Skin barrier repair",
            "Anti-aging properties"
        ]
    },
    {
        id: 2,
        name: "Glymed+ Peptide Cream",
        category: "skincare",
        price: 62.00,
        image: "assets/products/glymed-peptide-cream-box.jpeg",
        description: "Advanced peptide cream that helps improve skin firmness and reduces visible signs of aging.",
        ingredients: [
            "Peptide Complex",
            "Aqua (Water)",
            "Glycerin",
            "Hyaluronic Acid",
            "Caprylic/Capric Triglyceride",
            "Cetearyl Alcohol",
            "Dimethicone",
            "Phenoxyethanol"
        ],
        benefits: [
            "Improves skin firmness",
            "Reduces fine lines",
            "Hydrates deeply",
            "Anti-aging peptides"
        ]
    },
    {
        id: 3,
        name: "Glymed+ Skin Recovery Mist",
        category: "skincare",
        price: 38.00,
        image: "assets/products/glymed-skin-recovery-mist.jpeg",
        description: "Step 2 Treat - Regenerative skin mist that helps repair and restore the skin's natural balance.",
        ingredients: [
            "Aqua (Water)",
            "Glycerin",
            "Panthenol",
            "Allantoin",
            "Chamomilla Recutita Extract",
            "Aloe Barbadensis Leaf Juice",
            "Sodium PCA",
            "Phenoxyethanol"
        ],
        benefits: [
            "Skin regeneration",
            "Hydrating mist",
            "Calms irritation",
            "Restores skin balance"
        ]
    },
    {
        id: 4,
        name: "Beautiful Brows & Lashes Duo Tonic",
        category: "lash-care",
        price: 58.00,
        image: "assets/products/beautiful-brows-lashes-duo.jpeg",
        description: "Professional dual-action tonic for brows and lashes that promotes growth and strengthens hair follicles.",
        ingredients: [
            "Aqua (Water)",
            "Biotin",
            "Peptide Complex",
            "Panthenol",
            "Castor Oil",
            "Vitamin E",
            "Arginine",
            "Glycerin",
            "Phenoxyethanol"
        ],
        benefits: [
            "Promotes brow & lash growth",
            "Strengthens hair follicles",
            "Professional formula",
            "Visible results in 4-6 weeks"
        ]
    },
    {
        id: 5,
        name: "Glymed+ Vitamin C Cleanser",
        category: "skincare",
        price: 44.00,
        image: "assets/products/glymed-vitamin-c-cleanser.jpeg",
        description: "Step 1 Cleanse - Brightening cleanser with Vitamin C that gently cleanses while providing antioxidant protection.",
        ingredients: [
            "Vitamin C (Ascorbic Acid)",
            "Aqua (Water)",
            "Cocamidopropyl Betaine",
            "Glycerin",
            "Sodium Lauroyl Sarcosinate",
            "Citrus Extract",
            "Phenoxyethanol"
        ],
        benefits: [
            "Brightens skin tone",
            "Antioxidant protection",
            "Gentle daily cleansing",
            "Vitamin C infusion"
        ]
    },
    {
        id: 6,
        name: "Clean Skin Club Clean Towels XL",
        category: "tools",
        price: 18.00,
        image: "assets/products/clean-skin-club-towels.jpeg",
        description: "Ultra-soft, 100% USDA bio-based, clinically tested, vegan clean towels. 50 count XL size for face and body.",
        ingredients: [
            "100% USDA Bio-based materials",
            "Vegan certified",
            "Clinically tested",
            "Ultra-soft fibers"
        ],
        benefits: [
            "Hygienic single-use",
            "Ultra-soft texture",
            "Eco-friendly materials",
            "XL size versatility"
        ]
    },
    {
        id: 7,
        name: "Glymed+ Elite Idyllic Cleanser",
        category: "skincare",
        price: 52.00,
        image: "assets/products/glymed-idyllic-cleanser.jpeg",
        description: "Elite Step 1 Cleanse - Premium cleanser with 3% Mandelic Acid for gentle exfoliation and deep cleansing.",
        ingredients: [
            "Mandelic Acid (3%)",
            "Aqua (Water)",
            "Cocamidopropyl Betaine",
            "Glycerin",
            "Sodium Lauroyl Sarcosinate",
            "Aloe Barbadensis Leaf Juice",
            "Phenoxyethanol"
        ],
        benefits: [
            "Gentle AHA exfoliation",
            "Deep pore cleansing",
            "Brightens complexion",
            "Suitable for sensitive skin"
        ]
    },
    {
        id: 8,
        name: "Glymed+ Vitamin C Cream",
        category: "skincare",
        price: 58.00,
        image: "assets/products/glymed-vitamin-c-cream.jpeg",
        description: "Step 3 Balance - Vitamin C cream that brightens and protects while providing deep hydration.",
        ingredients: [
            "Vitamin C (L-Ascorbic Acid)",
            "Aqua (Water)",
            "Glycerin",
            "Caprylic/Capric Triglyceride",
            "Hyaluronic Acid",
            "Vitamin E",
            "Phenoxyethanol"
        ],
        benefits: [
            "Brightens skin tone",
            "Antioxidant protection",
            "Reduces dark spots",
            "Hydrating formula"
        ]
    },
    {
        id: 9,
        name: "SIV Biome Balancing Serum",
        category: "skincare",
        price: 48.00,
        image: "assets/products/siv-biome-balancing-serum.jpeg",
        description: "Advanced biome balancing serum that helps restore and maintain healthy skin microbiome.",
        ingredients: [
            "Prebiotics",
            "Probiotics",
            "Aqua (Water)",
            "Glycerin",
            "Niacinamide",
            "Hyaluronic Acid",
            "Phenoxyethanol"
        ],
        benefits: [
            "Balances skin microbiome",
            "Strengthens skin barrier",
            "Reduces inflammation",
            "Improves skin health"
        ]
    },
    {
        id: 10,
        name: "Glymed+ Mega Cream Cleanser",
        category: "skincare",
        price: 46.00,
        image: "assets/products/glymed-mega-cream-cleanser.jpeg",
        description: "Step 1 Cleanse - Rich cream cleanser that gently removes makeup and impurities while nourishing the skin.",
        ingredients: [
            "Aqua (Water)",
            "Glycerin",
            "Cetearyl Alcohol",
            "Caprylic/Capric Triglyceride",
            "Shea Butter",
            "Aloe Barbadensis Leaf Juice",
            "Phenoxyethanol"
        ],
        benefits: [
            "Gentle makeup removal",
            "Nourishing formula",
            "Suitable for dry skin",
            "Non-stripping cleanser"
        ]
    },
    {
        id: 11,
        name: "Glymed+ Elite Foaming Cleanser",
        category: "skincare",
        price: 44.00,
        image: "assets/products/glymed-foaming-cleanser.jpeg",
        description: "Elite Step 1 Cleanse - Foaming cleanser with Amino Acids that purifies while maintaining skin balance.",
        ingredients: [
            "Amino Acids",
            "Aqua (Water)",
            "Cocamidopropyl Betaine",
            "Glycerin",
            "Sodium Lauroyl Sarcosinate",
            "Panthenol",
            "Phenoxyethanol"
        ],
        benefits: [
            "Deep pore cleansing",
            "Amino acid nutrition",
            "Maintains pH balance",
            "Gentle foaming action"
        ]
    },
    {
        id: 12,
        name: "Glymed+ Elite Peptide Micro Scrub",
        category: "skincare",
        price: 54.00,
        image: "assets/products/glymed-peptide-micro-scrub.jpeg",
        description: "Elite Step 2 Treat - Micro exfoliating scrub with peptides that refines skin texture and promotes renewal.",
        ingredients: [
            "Peptide Complex",
            "Micro Exfoliating Beads",
            "Aqua (Water)",
            "Glycerin",
            "Jojoba Oil",
            "Vitamin E",
            "Phenoxyethanol"
        ],
        benefits: [
            "Gentle micro exfoliation",
            "Peptide skin renewal",
            "Refines skin texture",
            "Promotes cell turnover"
        ]
    },
    {
        id: 13,
        name: "Glymed+ CBD Regenerative Eye Cream",
        category: "skincare",
        price: 68.00,
        image: "assets/products/glymed-cbd-eye-cream.jpeg",
        description: "Step 3 Balance - CBD-infused regenerative eye cream that reduces puffiness and fine lines around the delicate eye area.",
        ingredients: [
            "CBD (Cannabidiol)",
            "Peptide Complex",
            "Hyaluronic Acid",
            "Caffeine",
            "Vitamin E",
            "Aqua (Water)",
            "Phenoxyethanol"
        ],
        benefits: [
            "Reduces puffiness",
            "CBD anti-inflammatory",
            "Minimizes fine lines",
            "Hydrates delicate skin"
        ]
    },
    {
        id: 14,
        name: "Glymed+ Elite Revitalizing Essence",
        category: "skincare",
        price: 72.00,
        image: "assets/products/glymed-revitalizing-essence.jpeg",
        description: "Elite Step 2 Treat - Advanced revitalizing essence with NAD+ that energizes and renews skin at the cellular level.",
        ingredients: [
            "NAD+ (Nicotinamide Adenine Dinucleotide)",
            "Niacinamide",
            "Hyaluronic Acid",
            "Peptides",
            "Aqua (Water)",
            "Glycerin",
            "Phenoxyethanol"
        ],
        benefits: [
            "Cellular energy boost",
            "Anti-aging NAD+",
            "Skin renewal",
            "Improves elasticity"
        ]
    },
    {
        id: 15,
        name: "Glymed+ Cell Protection Balm",
        category: "skincare",
        price: 64.00,
        image: "assets/products/glymed-cell-protection-balm.jpeg",
        description: "Step 3 Balance - Protective balm that shields skin from environmental damage while providing deep nourishment.",
        ingredients: [
            "Antioxidant Complex",
            "Shea Butter",
            "Ceramides",
            "Vitamin E",
            "Squalane",
            "Aqua (Water)",
            "Phenoxyethanol"
        ],
        benefits: [
            "Environmental protection",
            "Deep nourishment",
            "Barrier repair",
            "Long-lasting hydration"
        ]
    },
    {
        id: 16,
        name: "Glymed+ CBD Skin Mist",
        category: "skincare",
        price: 52.00,
        image: "assets/products/glymed-cbd-skin-mist.jpeg",
        description: "Step 2 Treat - Calming CBD skin mist that soothes irritation and provides therapeutic benefits throughout the day.",
        ingredients: [
            "CBD (Cannabidiol)",
            "Aqua (Water)",
            "Aloe Barbadensis Leaf Juice",
            "Chamomilla Recutita Extract",
            "Glycerin",
            "Panthenol",
            "Phenoxyethanol"
        ],
        benefits: [
            "CBD therapeutic effects",
            "Calms inflammation",
            "Instant hydration",
            "Reduces redness"
        ]
    },
    {
        id: 17,
        name: "Glymed+ Diamond Bright Skin Illuminator",
        category: "skincare",
        price: 78.00,
        image: "assets/products/glymed-diamond-bright-illuminator.jpeg",
        description: "Step 2 Treat - Luxurious illuminating serum that brightens and adds radiance for a diamond-like glow.",
        ingredients: [
            "Diamond Powder",
            "Vitamin C",
            "Niacinamide",
            "Hyaluronic Acid",
            "Peptides",
            "Aqua (Water)",
            "Phenoxyethanol"
        ],
        benefits: [
            "Instant radiance",
            "Diamond-bright glow",
            "Evens skin tone",
            "Luxury skincare"
        ]
    },
    {
        id: 18,
        name: "Bioelements Raydefense SPF 30",
        category: "skincare",
        price: 42.00,
        image: "assets/products/bioelements-raydefense-spf30.jpeg",
        description: "Broad spectrum SPF 30 sunscreen with natural moisturizers for daily UV protection without white residue.",
        ingredients: [
            "Zinc Oxide",
            "Titanium Dioxide",
            "Aloe Barbadensis Leaf Juice",
            "Glycerin",
            "Natural Moisturizers",
            "Aqua (Water)",
            "Phenoxyethanol"
        ],
        benefits: [
            "Broad spectrum protection",
            "Natural moisturizers",
            "No white residue",
            "Daily UV defense"
        ]
    },
    {
        id: 19,
        name: "Glymed+ Elite Peptide Firming Cleanser",
        category: "skincare",
        price: 58.00,
        image: "assets/products/glymed-peptide-firming-cleanser.jpeg",
        description: "Elite Step 1 Cleanse - Firming cleanser with peptides that cleanses while promoting skin elasticity and firmness.",
        ingredients: [
            "Peptide Complex",
            "Aqua (Water)",
            "Cocamidopropyl Betaine",
            "Glycerin",
            "Hyaluronic Acid",
            "Panthenol",
            "Phenoxyethanol"
        ],
        benefits: [
            "Firming peptides",
            "Gentle cleansing",
            "Improves elasticity",
            "Anti-aging benefits"
        ]
    },
    {
        id: 20,
        name: "Glymed+ Elite Bio Renewal Serum",
        category: "skincare",
        price: 88.00,
        image: "assets/products/glymed-bio-renewal-serum.jpeg",
        description: "Elite Step 2 Treat - Premium bio renewal serum that accelerates skin regeneration and cellular renewal.",
        ingredients: [
            "Bio-Renewal Complex",
            "Growth Factors",
            "Peptides",
            "Hyaluronic Acid",
            "Vitamin C",
            "Aqua (Water)",
            "Phenoxyethanol"
        ],
        benefits: [
            "Accelerated renewal",
            "Growth factor therapy",
            "Cellular regeneration",
            "Premium anti-aging"
        ]
    },
    {
        id: 21,
        name: "S'eau Prima Foundational Face Mist",
        category: "skincare",
        price: 28.00,
        image: "assets/products/seau-prima-face-mist.jpeg",
        description: "Foundational face mist that prepares and primes skin for optimal product absorption and hydration.",
        ingredients: [
            "Mineral Water",
            "Glycerin",
            "Hyaluronic Acid",
            "Botanical Extracts",
            "Aqua (Water)",
            "Phenoxyethanol"
        ],
        benefits: [
            "Primes skin",
            "Enhances absorption",
            "Instant hydration",
            "Foundational care"
        ]
    },
    {
        id: 22,
        name: "Glymed+ Daily Skin Clarifier",
        category: "skincare",
        price: 36.00,
        image: "assets/products/glymed-daily-skin-clarifier.jpeg",
        description: "Step 2 Treat - Daily clarifying lotion that helps balance oil production and refine skin texture.",
        ingredients: [
            "Salicylic Acid",
            "Niacinamide",
            "Aqua (Water)",
            "Glycerin",
            "Witch Hazel",
            "Panthenol",
            "Phenoxyethanol"
        ],
        benefits: [
            "Balances oil production",
            "Refines pores",
            "Daily clarification",
            "Improves texture"
        ]
    },
    {
        id: 23,
        name: "Glymed+ Hydrating Lip Balm",
        category: "skincare",
        price: 16.00,
        image: "assets/products/glymed-hydrating-lip-balm.jpeg",
        description: "Step 3 Balance - Nourishing lip balm that provides long-lasting hydration and protection for soft, smooth lips.",
        ingredients: [
            "Shea Butter",
            "Beeswax",
            "Coconut Oil",
            "Vitamin E",
            "Jojoba Oil",
            "Natural Flavoring"
        ],
        benefits: [
            "Long-lasting hydration",
            "Lip protection",
            "Smooth texture",
            "Natural ingredients"
        ]
    },
    {
        id: 24,
        name: "Glymed+ Refining Body Scrub",
        category: "skincare",
        price: 44.00,
        image: "assets/products/glymed-refining-body-scrub.jpeg",
        description: "Step 1 Cleanse - Exfoliating body scrub with Alpha Hydroxy Acids that refines and smooths skin texture.",
        ingredients: [
            "Alpha Hydroxy Acids",
            "Exfoliating Beads",
            "Aqua (Water)",
            "Glycerin",
            "Jojoba Oil",
            "Vitamin E",
            "Phenoxyethanol"
        ],
        benefits: [
            "Body exfoliation",
            "AHA skin renewal",
            "Smooths texture",
            "Refines skin"
        ]
    },
    {
        id: 25,
        name: "Glymed+ Comfort Cream",
        category: "skincare",
        price: 48.00,
        image: "assets/products/glymed-comfort-cream.jpeg",
        description: "Step 3 Balance - Soothing comfort cream with Aloe Vera that calms and hydrates sensitive or irritated skin.",
        ingredients: [
            "Aloe Vera",
            "Aqua (Water)",
            "Glycerin",
            "Shea Butter",
            "Chamomile Extract",
            "Panthenol",
            "Phenoxyethanol"
        ],
        benefits: [
            "Soothes irritation",
            "Aloe vera healing",
            "Gentle hydration",
            "Comfort for sensitive skin"
        ]
    }
];

// Shopping cart state
let cart = JSON.parse(localStorage.getItem('bareface-cart')) || [];
let currentCategory = 'all';

// Sales tax rate (adjust based on location)
const SALES_TAX_RATE = 0.0875; // 8.75%
const SHIPPING_COST = 5.99;

// Stripe configuration
const STRIPE_PUBLIC_KEY = 'pk_test_51234567890abcdef'; // Replace with your actual Stripe publishable key
let stripe;
let elements;
let cardElement;

// Initialize Stripe
function initializeStripe() {
    if (typeof Stripe !== 'undefined') {
        stripe = Stripe(STRIPE_PUBLIC_KEY);
        elements = stripe.elements();
        
        // Create card element
        cardElement = elements.create('card', {
            style: {
                base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                        color: '#aab7c4',
                    },
                },
                invalid: {
                    color: '#9e2146',
                },
            },
        });
        
        // Mount card element
        const cardElementDiv = document.getElementById('card-element');
        if (cardElementDiv) {
            cardElement.mount('#card-element');
            
            // Handle real-time validation errors from the card Element
            cardElement.on('change', ({error}) => {
                const displayError = document.getElementById('card-errors');
                if (error) {
                    displayError.textContent = error.message;
                } else {
                    displayError.textContent = '';
                }
            });
        }
    }
}

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('products-grid')) {
        initProductsPage();
    }
});

function initProductsPage() {
    renderProducts();
    setupCategoryFilters();
    setupCartFunctionality();
    updateCartUI();
    
    // Initialize Stripe when the checkout modal is opened
    setTimeout(initializeStripe, 1000);
}

// Render products grid
function renderProducts(category = 'all') {
    const productsGrid = document.getElementById('products-grid');
    const filteredProducts = category === 'all' 
        ? PRODUCTS 
        : PRODUCTS.filter(product => product.category === category);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.src='assets/placeholder-product.jpeg'; this.onerror=null;">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-ingredients">
                    <button class="ingredients-toggle" onclick="toggleIngredients(${product.id})">
                        <span>View Ingredients</span>
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    <div class="ingredients-dropdown" id="ingredients-${product.id}">
                        <h4>Ingredients:</h4>
                        <ul class="ingredients-list">
                            ${product.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                        </ul>
                        <h4>Benefits:</h4>
                        <ul class="benefits-list">
                            ${product.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-bag"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Toggle ingredients dropdown
function toggleIngredients(productId) {
    const dropdown = document.getElementById(`ingredients-${productId}`);
    const button = dropdown.previousElementSibling;
    const icon = button.querySelector('i');
    
    if (dropdown.classList.contains('active')) {
        dropdown.classList.remove('active');
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
        button.querySelector('span').textContent = 'View Ingredients';
    } else {
        // Close all other dropdowns
        document.querySelectorAll('.ingredients-dropdown.active').forEach(dd => {
            dd.classList.remove('active');
            const btn = dd.previousElementSibling;
            const ic = btn.querySelector('i');
            ic.classList.remove('fa-chevron-up');
            ic.classList.add('fa-chevron-down');
            btn.querySelector('span').textContent = 'View Ingredients';
        });
        
        // Open this dropdown
        dropdown.classList.add('active');
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
        button.querySelector('span').textContent = 'Hide Ingredients';
    }
}

// Setup category filters
function setupCategoryFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter products
            currentCategory = category;
            renderProducts(category);
        });
    });
}

// Add product to cart
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showAddToCartNotification(product.name);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    renderCartItems();
}

// Update cart quantity
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartUI();
            renderCartItems();
        }
    }
}

// Setup cart functionality
function setupCartFunctionality() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutClose = document.getElementById('checkout-close');
    const checkoutForm = document.getElementById('checkout-form');
    
    // Cart sidebar toggle
    cartToggle?.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        renderCartItems();
        document.body.style.overflow = 'hidden';
    });
    
    cartClose?.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Checkout modal
    checkoutBtn?.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        
        cartSidebar.classList.remove('active');
        checkoutModal.classList.add('active');
        renderCheckoutItems();
        updateCheckoutTotals();
    });
    
    checkoutClose?.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Checkout form submission
    checkoutForm?.addEventListener('submit', handleCheckoutSubmission);
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (cartSidebar.classList.contains('active') && 
            !cartSidebar.contains(e.target) && 
            !cartToggle.contains(e.target)) {
            cartSidebar.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Render cart items
function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Render checkout items
function renderCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-info">
                <span class="checkout-item-name">${item.name}</span>
                <span class="checkout-item-quantity">Qty: ${item.quantity}</span>
            </div>
            <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
}

// Calculate totals
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * SALES_TAX_RATE;
    const total = subtotal + tax;
    
    return { subtotal, tax, total };
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTax = document.getElementById('cart-tax');
    const cartTotal = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const { subtotal, tax, total } = calculateTotals();
    
    if (cartCount) cartCount.textContent = totalItems;
    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartTax) cartTax.textContent = `$${tax.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update checkout totals
function updateCheckoutTotals() {
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutTax = document.getElementById('checkout-tax');
    const checkoutShipping = document.getElementById('checkout-shipping');
    const checkoutTotal = document.getElementById('checkout-total');
    
    const { subtotal, tax } = calculateTotals();
    const totalWithShipping = subtotal + tax + SHIPPING_COST;
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
    if (checkoutShipping) checkoutShipping.textContent = `$${SHIPPING_COST.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${totalWithShipping.toFixed(2)}`;
}

// Handle checkout form submission
async function handleCheckoutSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = Object.fromEntries(formData);
    
    // Validate terms agreement
    if (!orderData.termsAgreement) {
        showNotification('Please agree to the Terms and Conditions', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = document.getElementById('submit-payment');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    
    btnText.textContent = 'Processing Payment...';
    btnSpinner.style.display = 'inline';
    submitBtn.disabled = true;
    
    try {
        // Calculate total
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * SALES_TAX_RATE;
        const total = subtotal + tax + SHIPPING_COST;
        
        // Create payment intent on your server
        const response = await fetch('payment-handler.php?endpoint=create-payment-intent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: Math.round(total * 100), // Convert to cents
                currency: 'usd',
                orderData: orderData,
                cartItems: cart
            }),
        });
        
        if (!response.ok) {
            throw new Error('Failed to create payment intent');
        }
        
        const { client_secret } = await response.json();
        
        // Confirm payment with Stripe
        const { error, paymentIntent } = await stripe.confirmCardPayment(client_secret, {
            payment_method: {
                card: cardElement,
                billing_details: {
                    name: `${orderData.firstName} ${orderData.lastName}`,
                    email: orderData.email,
                    phone: orderData.phone,
                    address: {
                        line1: orderData.address,
                        city: orderData.city,
                        state: orderData.state,
                        postal_code: orderData.zip,
                        country: 'US',
                    },
                },
            },
            shipping: {
                name: `${orderData.firstName} ${orderData.lastName}`,
                phone: orderData.phone,
                address: {
                    line1: orderData.address,
                    city: orderData.city,
                    state: orderData.state,
                    postal_code: orderData.zip,
                    country: 'US',
                },
            },
        });
        
        if (error) {
            // Payment failed
            document.getElementById('card-errors').textContent = error.message;
            throw new Error(error.message);
        } else if (paymentIntent.status === 'succeeded') {
            // Payment succeeded
            await handleSuccessfulPayment(paymentIntent, orderData);
        }
        
    } catch (error) {
        console.error('Payment error:', error);
        showNotification(`Payment failed: ${error.message}`, 'error');
    } finally {
        // Reset button state
        btnText.textContent = 'Complete Purchase';
        btnSpinner.style.display = 'none';
        submitBtn.disabled = false;
    }
}

async function handleSuccessfulPayment(paymentIntent, orderData) {
    try {
        // Send order confirmation to your server
        const response = await fetch('payment-handler.php?endpoint=process-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                paymentIntentId: paymentIntent.id,
                orderData: orderData,
                cartItems: cart,
                customerEmail: orderData.email
            }),
        });
        
        if (response.ok) {
            // Clear cart
            cart = [];
            saveCart();
            updateCartUI();
            
            // Close modal
            document.getElementById('checkout-modal').classList.remove('active');
            document.body.style.overflow = '';
            
            // Show success message
            showNotification('Payment successful! You will receive a confirmation email shortly.', 'success');
            
            // Reset form
            document.getElementById('checkout-form').reset();
            
            // Optional: Redirect to order confirmation page
            // window.location.href = `order-confirmation.html?payment_intent=${paymentIntent.id}`;
        } else {
            throw new Error('Failed to process order on server');
        }
        
    } catch (error) {
        console.error('Order processing error:', error);
        showNotification('Payment succeeded but there was an issue processing your order. Please contact support.', 'warning');
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('bareface-cart', JSON.stringify(cart));
}

// Show add to cart notification
function showAddToCartNotification(productName) {
    showNotification(`${productName} added to cart!`, 'success');
}

// Show notification (reusing from main script.js)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentNode.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        max-width: 400px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#733335' : type === 'error' ? '#d32f2f' : '#733335'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.4s ease-out;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        font-size: 1rem;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.4s ease-out';
            setTimeout(() => notification.remove(), 400);
        }
    }, 4000);
}

// Terms and conditions link handler
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('terms-link')) {
        e.preventDefault();
        document.getElementById('checkout-modal').classList.remove('active');
        document.getElementById('terms-conditions').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
