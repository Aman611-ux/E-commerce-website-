"use strict";

// ============================================================
// LUXORA — Complete JavaScript
// ============================================================

// ============================================================
// PRODUCTS DATA (30+ luxury products)
// ============================================================
const LUXORA_PRODUCTS = [{
    id: 1,
    name: "Classic Oxford Shirt",
    brand: "LUXORA",
    category: "Men",
    price: 4999,
    discount: 10,
    rating: 4.8,
    reviews: 124,
    stock: 45,
    description: "Premium cotton Oxford shirt with a tailored fit.",
    images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["new"]
}, {
    id: 2,
    name: "Slim Fit Formal Shirt",
    brand: "LUXORA",
    category: "Men",
    price: 5999,
    discount: 15,
    rating: 4.9,
    reviews: 89,
    stock: 32,
    description: "Tailored slim fit formal shirt in premium Egyptian cotton.",
    images: [
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["best-seller"]
}, {
    id: 3,
    name: "Linen Summer Shirt",
    brand: "LUXORA",
    category: "Men",
    price: 3999,
    discount: 20,
    rating: 4.6,
    reviews: 67,
    stock: 28,
    description: "Breathable linen shirt for the perfect summer look.",
    images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["new"]
}, {
    id: 4,
    name: "Leather Bomber Jacket",
    brand: "LUXORA",
    category: "Men",
    price: 15999,
    discount: 15,
    rating: 4.9,
    reviews: 78,
    stock: 15,
    description: "Genuine leather bomber jacket with a classic silhouette.",
    images: [
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["premium", "best-seller"]
}, {
    id: 5,
    name: "Wool Blend Overcoat",
    brand: "LUXORA",
    category: "Men",
    price: 18999,
    discount: 20,
    rating: 4.8,
    reviews: 56,
    stock: 12,
    description: "Elegant wool blend overcoat for the sophisticated gentleman.",
    images: [
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["premium"]
}, {
    id: 6,
    name: "Premium Leather Sneakers",
    brand: "LUXORA",
    category: "Men",
    price: 8999,
    discount: 15,
    rating: 4.7,
    reviews: 112,
    stock: 25,
    description: "Handcrafted leather sneakers with Italian craftsmanship.",
    images: [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["best-seller"]
}, {
    id: 7,
    name: "Luxury Chronograph Watch",
    brand: "LUXORA",
    category: "Men",
    price: 45999,
    discount: 5,
    rating: 4.9,
    reviews: 45,
    stock: 8,
    description: "Swiss-made chronograph with sapphire crystal.",
    images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["premium", "luxury"]
}, {
    id: 8,
    name: "Oud Perfume",
    brand: "LUXORA",
    category: "Men",
    price: 12999,
    discount: 10,
    rating: 4.8,
    reviews: 67,
    stock: 20,
    description: "Exquisite oud fragrance with notes of amber and sandalwood.",
    images: [
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["luxury"]
}, {
    id: 9,
    name: "Leather Messenger Bag",
    brand: "LUXORA",
    category: "Men",
    price: 18999,
    discount: 15,
    rating: 4.7,
    reviews: 34,
    stock: 10,
    description: "Full-grain leather messenger bag with brass hardware.",
    images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["premium"]
}, {
    id: 10,
    name: "Silk Blouse",
    brand: "LUXORA",
    category: "Women",
    price: 7999,
    discount: 15,
    rating: 4.9,
    reviews: 67,
    stock: 20,
    description: "Luxurious silk blouse with an elegant drape.",
    images: [
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["new", "premium"]
}, {
    id: 11,
    name: "Silk Midi Dress",
    brand: "LUXORA",
    category: "Women",
    price: 12999,
    discount: 20,
    rating: 4.8,
    reviews: 89,
    stock: 15,
    description: "Elegant silk midi dress with a flattering silhouette.",
    images: [
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["best-seller", "premium"]
}, {
    id: 12,
    name: "Floral Maxi Dress",
    brand: "LUXORA",
    category: "Women",
    price: 8999,
    discount: 15,
    rating: 4.5,
    reviews: 56,
    stock: 25,
    description: "Beautiful floral maxi dress with a flowing silhouette.",
    images: [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["new"]
}, {
    id: 13,
    name: "Trench Coat",
    brand: "LUXORA",
    category: "Women",
    price: 16999,
    discount: 10,
    rating: 4.7,
    reviews: 34,
    stock: 10,
    description: "Classic trench coat in premium cotton gabardine.",
    images: [
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["premium"]
}, {
    id: 14,
    name: "Leather Tote Bag",
    brand: "LUXORA",
    category: "Women",
    price: 21999,
    discount: 15,
    rating: 4.9,
    reviews: 56,
    stock: 8,
    description: "Spacious leather tote bag for the modern woman.",
    images: [
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["luxury", "best-seller"]
}, {
    id: 15,
    name: "Gold Pendant Necklace",
    brand: "LUXORA",
    category: "Women",
    price: 34999,
    discount: 5,
    rating: 4.9,
    reviews: 34,
    stock: 6,
    description: "18K gold pendant necklace with diamond accent.",
    images: [
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["luxury", "premium"]
}, {
    id: 16,
    name: "Pearl Earrings",
    brand: "LUXORA",
    category: "Women",
    price: 19999,
    discount: 10,
    rating: 4.8,
    reviews: 45,
    stock: 12,
    description: "Cultured pearl earrings with 14K gold setting.",
    images: [
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["premium"]
}, {
    id: 17,
    name: "Rose Gold Watch",
    brand: "LUXORA",
    category: "Women",
    price: 39999,
    discount: 5,
    rating: 4.9,
    reviews: 34,
    stock: 8,
    description: "Elegant rose gold watch with mother of pearl dial.",
    images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["luxury"]
}, {
    id: 18,
    name: "White Leather Sneakers",
    brand: "LUXORA",
    category: "Women",
    price: 7999,
    discount: 15,
    rating: 4.6,
    reviews: 89,
    stock: 30,
    description: "Classic white leather sneakers with a sleek silhouette.",
    images: [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["best-seller"]
}, {
    id: 19,
    name: "Floral Perfume",
    brand: "LUXORA",
    category: "Women",
    price: 10999,
    discount: 10,
    rating: 4.7,
    reviews: 78,
    stock: 25,
    description: "Captivating floral fragrance with notes of rose and jasmine.",
    images: [
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["best-seller"]
}, {
    id: 20,
    name: "Leather Cardholder",
    brand: "LUXORA",
    category: "Accessories",
    price: 3999,
    discount: 10,
    rating: 4.5,
    reviews: 67,
    stock: 45,
    description: "Slim leather cardholder with multiple slots.",
    images: [
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: []
}, {
    id: 21,
    name: "Silk Scarf",
    brand: "LUXORA",
    category: "Accessories",
    price: 5999,
    discount: 15,
    rating: 4.4,
    reviews: 34,
    stock: 20,
    description: "Luxurious silk scarf with an elegant print.",
    images: [
        "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["new"]
}, {
    id: 22,
    name: "Suede Chelsea Boots",
    brand: "LUXORA",
    category: "Men",
    price: 12999,
    discount: 15,
    rating: 4.8,
    reviews: 45,
    stock: 18,
    description: "Premium suede Chelsea boots with elastic side panels.",
    images: [
        "https://images.unsplash.com/photo-1559297433-4a5710c1a0bd?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1559297433-4a5710c1a0bd?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: true,
    badges: ["best-seller"]
}, {
    id: 23,
    name: "Cashmere Sweater",
    brand: "LUXORA",
    category: "Men",
    price: 14999,
    discount: 10,
    rating: 4.9,
    reviews: 34,
    stock: 12,
    description: "100% cashmere sweater with a classic crewneck.",
    images: [
        "https://images.unsplash.com/photo-1614975055698-305b95052c68?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1614975055698-305b95052c68?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["premium"]
}, {
    id: 24,
    name: "Linen Jumpsuit",
    brand: "LUXORA",
    category: "Women",
    price: 9999,
    discount: 15,
    rating: 4.5,
    reviews: 28,
    stock: 15,
    description: "Breathable linen jumpsuit with a wide leg.",
    images: [
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["new"]
}, {
    id: 25,
    name: "Leather Skirt",
    brand: "LUXORA",
    category: "Women",
    price: 11999,
    discount: 10,
    rating: 4.7,
    reviews: 34,
    stock: 12,
    description: "Premium leather skirt with a sleek midi length.",
    images: [
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["premium"]
}, {
    id: 26,
    name: "Statement Necklace",
    brand: "LUXORA",
    category: "Women",
    price: 15999,
    discount: 5,
    rating: 4.6,
    reviews: 23,
    stock: 10,
    description: "Bold statement necklace with semi-precious stones.",
    images: [
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: ["luxury"]
}, {
    id: 27,
    name: "Leather Gloves",
    brand: "LUXORA",
    category: "Accessories",
    price: 7999,
    discount: 10,
    rating: 4.4,
    reviews: 23,
    stock: 18,
    description: "Italian leather gloves with cashmere lining.",
    images: [
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: []
}, {
    id: 28,
    name: "Travel Wallet",
    brand: "LUXORA",
    category: "Accessories",
    price: 6999,
    discount: 5,
    rating: 4.5,
    reviews: 34,
    stock: 25,
    description: "Premium travel wallet with passport holder.",
    images: [
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: false,
    isBestSeller: false,
    badges: []
}, {
    id: 29,
    name: "Limited Edition Suit",
    brand: "LUXORA",
    category: "Men",
    price: 49999,
    discount: 0,
    rating: 4.9,
    reviews: 12,
    stock: 3,
    description: "Hand-tailored suit in premium Italian wool.",
    images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["luxury", "premium", "limited"]
}, {
    id: 30,
    name: "Diamond Bracelet",
    brand: "LUXORA",
    category: "Women",
    price: 89999,
    discount: 5,
    rating: 5.0,
    reviews: 8,
    stock: 2,
    description: "Bracelet featuring genuine diamonds in 18K gold.",
    images: [
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&auto=format",
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop&auto=format"
    ],
    isNew: true,
    isBestSeller: false,
    badges: ["luxury", "premium"]
}];

// ============================================================
// CART
// ============================================================
const Cart = {
    getItems: function() {
        try { return JSON.parse(localStorage.getItem('luxora_cart')) || []; } catch { return []; }
    },
    saveItems: function(items) {
        localStorage.setItem('luxora_cart', JSON.stringify(items));
        this.updateBadge();
    },
    add: function(id, qty = 1) {
        const items = this.getItems();
        const existing = items.find(i => i.id === id);
        if (existing) { existing.quantity += qty; } else {
            const product = LUXORA_PRODUCTS.find(p => p.id === id);
            if (!product) return;
            items.push({ id: product.id, name: product.name, price: product.price, discount: product
                    .discount || 0, image: product.images[0], quantity: qty });
        }
        this.saveItems(items);
        App.showToast('Added to cart!');
    },
    remove: function(id) {
        let items = this.getItems();
        items = items.filter(i => i.id !== id);
        this.saveItems(items);
    },
    updateQuantity: function(id, qty) {
        const items = this.getItems();
        const item = items.find(i => i.id === id);
        if (item) {
            if (qty <= 0) { this.remove(id); return; }
            item.quantity = qty;
            this.saveItems(items);
        }
    },
    getTotals: function() {
        const items = this.getItems();
        let subtotal = 0;
        items.forEach(item => {
            const price = item.price;
            const disc = item.discount || 0;
            const discountedPrice = disc > 0 ? Math.round(price * (1 - disc / 100)) : price;
            subtotal += discountedPrice * item.quantity;
        });
        const tax = Math.round(subtotal * 0.12);
        const shipping = subtotal > 10000 ? 0 : 499;
        return { subtotal, tax, shipping, total: subtotal + tax + shipping };
    },
    updateBadge: function() {
        const badge = document.getElementById('cartCount');
        if (!badge) return;
        const items = this.getItems();
        const total = items.reduce((s, i) => s + i.quantity, 0);
        badge.textContent = total;
    }
};

// ============================================================
// WISHLIST
// ============================================================
const Wishlist = {
    getItems: function() {
        try { return JSON.parse(localStorage.getItem('luxora_wishlist')) || []; } catch { return []; }
    },
    saveItems: function(items) {
        localStorage.setItem('luxora_wishlist', JSON.stringify(items));
        this.updateBadge();
    },
    toggle: function(id) {
        let items = this.getItems();
        const index = items.indexOf(id);
        if (index > -1) { items.splice(index, 1);
            App.showToast('Removed from wishlist'); } else { items.push(id);
            App.showToast('Added to wishlist'); }
        this.saveItems(items);
        this.updateUI(id, index === -1);
    },
    isInWishlist: function(id) { return this.getItems().includes(id); },
    updateUI: function(id, added) {
        document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`).forEach(btn => {
            btn.classList.toggle('active', added);
        });
    },
    updateBadge: function() {
        const badge = document.getElementById('wishlistCount');
        if (!badge) return;
        badge.textContent = this.getItems().length;
    }
};

// ============================================================
// APP HELPERS
// ============================================================
const App = {
    renderStars: function(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        let html = '';
        for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
        if (half) html += '<i class="fas fa-star-half-alt"></i>';
        const empty = 5 - full - half;
        for (let i = 0; i < empty; i++) html += '<i class="far fa-star"></i>';
        return html;
    },
    showToast: function(message) {
        const container = document.getElementById('toastContainer') || (function() {
            const c = document.createElement('div');
            c.id = 'toastContainer';
            c.style.cssText =
                'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:0.5rem;align-items:center;max-width:90%;pointer-events:none;';
            document.body.appendChild(c);
            return c;
        })();
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.style.cssText =
            'background:var(--bg-card);backdrop-filter:blur(12px);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:0.8rem 1.5rem;box-shadow:var(--shadow);color:var(--text-primary);font-size:0.9rem;pointer-events:auto;animation:fadeUp 0.4s ease;border-left:4px solid var(--gold);';
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-20px)';
            toast.style.transition = 'opacity 0.3s, transform 0.3s';
            setTimeout(() => { if (toast.parentNode) toast.remove(); }, 300);
        }, 3000);
    },
    showQuickView: function(product) {
        if (!product) return;
        const disc = product.discount || 0;
        const price = disc > 0 ? Math.round(product.price * (1 - disc / 100)) : product.price;
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.style.cssText =
            'position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);backdrop-filter:blur(12px);animation:fadeUp 0.3s ease;';
        modal.innerHTML = `
                <div class="quick-view-content glass-card" style="max-width:700px;width:90%;max-height:90vh;overflow-y:auto;padding:2rem;position:relative;">
                    <button class="quick-view-close" style="position:absolute;top:1rem;right:1rem;background:none;border:none;color:var(--text-secondary);font-size:1.3rem;cursor:pointer;">&times;</button>
                    <div class="row g-4">
                        <div class="col-md-6"><img src="${product.images[0]}" alt="${product.name}" style="width:100%;border-radius:var(--radius-md);" /></div>
                        <div class="col-md-6">
                            <div class="product-brand text-muted" style="font-size:0.75rem;text-transform:uppercase;">${product.brand}</div>
                            <h4>${product.name}</h4>
                            <div class="product-rating">${App.renderStars(product.rating)} (${product.reviews} reviews)</div>
                            <div class="product-price my-2"><span class="current fw-bold" style="font-size:1.4rem;">₹${price.toLocaleString('en-IN')}</span>${disc > 0 ? `<span class="original text-muted ms-2" style="text-decoration:line-through;">₹${product.price.toLocaleString('en-IN')}</span>` : ''}</div>
                            <p class="text-secondary">${product.description}</p>
                            <button class="btn-primary-custom w-100 add-quick-cart" data-id="${product.id}"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
                            <button class="btn-outline-custom w-100 mt-2 add-quick-wishlist" data-id="${product.id}"><i class="fas fa-heart"></i> Add to Wishlist</button>
                        </div>
                    </div>
                </div>
            `;
        document.body.appendChild(modal);
        modal.querySelector('.quick-view-close').addEventListener('click', function() { modal.remove(); });
        modal.addEventListener('click', function(e) { if (e.target === this) modal.remove(); });
        modal.querySelector('.add-quick-cart').addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            Cart.add(id);
            modal.remove();
        });
        modal.querySelector('.add-quick-wishlist').addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            Wishlist.toggle(id);
            modal.remove();
        });
    }
};

// ============================================================
// RENDER PRODUCTS
// ============================================================
function renderProductCard(product, showActions = true) {
    const disc = product.discount || 0;
    const price = disc > 0 ? Math.round(product.price * (1 - disc / 100)) : product.price;
    let badges = '';
    if (disc > 0) badges += `<span class="badge-item badge-discount">-${disc}%</span>`;
    if (product.isNew) badges += `<span class="badge-item badge-new">New</span>`;
    if (product.isBestSeller) badges += `<span class="badge-item badge-best">Best Seller</span>`;
    if (product.badges && product.badges.includes('premium')) badges +=
        `<span class="badge-item badge-premium">Premium</span>`;
    if (product.badges && product.badges.includes('luxury')) badges +=
        `<span class="badge-item badge-luxury">Luxury</span>`;
    const isWishlisted = Wishlist.isInWishlist(product.id);
    return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
                    <img src="${product.images[1] || product.images[0]}" alt="${product.name}" loading="lazy" />
                    ${badges ? `<div class="product-badges">${badges}</div>` : ''}
                    <div class="product-actions">
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}"><i class="fas fa-heart"></i></button>
                        <button class="quick-view" data-id="${product.id}"><i class="fas fa-eye"></i></button>
                    </div>
                </div>
                <div class="product-body">
                    <div class="product-brand">${product.brand}</div>
                    <div class="product-name">${product.name}</div>
                    <div class="product-rating"><span class="stars">${App.renderStars(product.rating)}</span> <span>(${product.reviews})</span></div>
                    <div class="product-price"><span class="current">₹${price.toLocaleString('en-IN')}</span>${disc > 0 ? `<span class="original">₹${product.price.toLocaleString('en-IN')}</span>` : ''}</div>
                    ${showActions ? `<button class="product-add" data-id="${product.id}">Add to Cart</button>` : ''}
                </div>
            </div>
        `;
}

function renderProductsInGrid(container, products, showActions = true) {
    if (!container) return;
    if (products.length === 0) {
        container.innerHTML =
            `<div class="no-products"><i class="fas fa-box-open"></i><h5>No products found</h5></div>`;
        return;
    }
    container.innerHTML = products.map(p => renderProductCard(p, showActions)).join('');
    // Attach events
    container.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            Wishlist.toggle(id);
            this.classList.toggle('active');
        });
    });
    container.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            const product = LUXORA_PRODUCTS.find(p => p.id === id);
            if (product) App.showQuickView(product);
        });
    });
    container.querySelectorAll('.product-add').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.dataset.id);
            Cart.add(id);
            this.textContent = '✓ In Cart';
            this.classList.add('in-cart');
        });
    });
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const product = LUXORA_PRODUCTS.find(p => p.id === id);
            if (product) App.showQuickView(product);
        });
    });
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(pageId) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
        window.location.hash = pageId;
    }
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + pageId) link.classList.add('active');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (pageId === 'shop') renderShopProducts();
    else if (pageId === 'men') renderCategoryProducts('Men');
    else if (pageId === 'women') renderCategoryProducts('Women');
    else if (pageId === 'home') {
        setTimeout(function() {
            if (document.getElementById('heroSwiper')) {
                new Swiper('#heroSwiper', {
                    loop: true,
                    autoplay: { delay: 6000, disableOnInteraction: false },
                    pagination: { el: '.swiper-pagination', clickable: true },
                    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                    effect: 'fade',
                    speed: 1000
                });
            }
        }, 100);
    }
}

window.navigateTo = navigateTo;

// ============================================================
// SHOP & CATEGORY RENDERING
// ============================================================
function renderShopProducts() {
    const container = document.getElementById('shopProducts');
    if (!container) return;
    const category = document.getElementById('shopCategoryFilter')?.value || 'all';
    const maxPrice = parseInt(document.getElementById('shopPriceRange')?.value || 100000);
    const sort = document.getElementById('shopSortBy')?.value || 'popularity';
    let filtered = LUXORA_PRODUCTS.filter(p => {
        if (category !== 'all' && p.category !== category) return false;
        if (p.price > maxPrice) return false;
        return true;
    });
    switch (sort) {
        case 'newest':
            filtered.sort((a, b) => (a.isNew ? 1 : 0) - (b.isNew ? 1 : 0));
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        default:
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }
    document.getElementById('shopProductCount').textContent = filtered.length + ' products';
    renderProductsInGrid(container, filtered);
}

function renderCategoryProducts(category) {
    const container = category === 'Men' ? document.getElementById('menProducts') : document.getElementById(
    'womenProducts');
    if (!container) return;
    const products = LUXORA_PRODUCTS.filter(p => p.category === category);
    renderProductsInGrid(container, products);
}

// ============================================================
// DARK MODE
// ============================================================
const darkToggle = document.getElementById('darkToggle');
const savedTheme = localStorage.getItem('luxora_theme') || 'dark';
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    darkToggle.querySelector('i').className = 'fas fa-sun';
}
darkToggle.addEventListener('click', function() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const next = isLight ? 'dark' : 'light';
    if (next === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        this.querySelector('i').className = 'fas fa-sun';
    } else {
        document.documentElement.removeAttribute('data-theme');
        this.querySelector('i').className = 'fas fa-moon';
    }
    localStorage.setItem('luxora_theme', next);
});

// ============================================================
// SCROLL PROGRESS, NAVBAR, BACK TO TOP
// ============================================================
window.addEventListener('scroll', function() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('scrollProgress').style.width = (scrollTop / docHeight * 100) + '%';
    const backBtn = document.getElementById('backToTop');
    if (scrollTop > 500) backBtn.classList.add('show');
    else backBtn.classList.remove('show');
    const navbar = document.getElementById('navbar');
    if (scrollTop > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});
document.getElementById('backToTop').addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// SEARCH
// ============================================================
document.getElementById('searchToggle').addEventListener('click', function() {
    document.getElementById('searchOverlay').classList.add('active');
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
});
document.getElementById('searchClose').addEventListener('click', function() {
    document.getElementById('searchOverlay').classList.remove('active');
});
document.getElementById('searchOverlay').addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('active');
});
document.getElementById('searchInput').addEventListener('input', function() {
    const query = this.value.trim();
    const results = document.getElementById('searchResults');
    if (!query) { results.innerHTML = '<p class="search-hint">Type to search our luxury collection...</p>'; return; }
    const filtered = LUXORA_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    );
    if (filtered.length === 0) {
        results.innerHTML = '<p class="search-hint">No products found</p>';
        return;
    }
    results.innerHTML = filtered.slice(0, 8).map(p =>
        `<div class="result-item" onclick="navigateTo('shop')"><img class="result-image" src="${p.images[0]}" alt="${p.name}" /><div class="result-info"><div class="result-name">${p.name}</div><div class="result-category">${p.category} · ${p.brand}</div></div></div>`
    ).join('');
});
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault();
        document.getElementById('searchToggle').click(); }
    if (e.key === 'Escape') document.getElementById('searchOverlay').classList.remove('active');
});

// ============================================================
// NEWSLETTER
// ============================================================
document.getElementById('newsletterBtn').addEventListener('click', function() {
    const email = document.getElementById('newsletterEmail').value.trim();
    if (email && email.includes('@')) {
        alert('📧 Thank you for subscribing to LUXORA!');
        document.getElementById('newsletterEmail').value = '';
    } else {
        alert('⚠️ Please enter a valid email address.');
    }
});

// ============================================================
// SWIPER INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    // Hero Swiper
    if (document.getElementById('heroSwiper')) {
        new Swiper('#heroSwiper', {
            loop: true,
            autoplay: { delay: 6000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            effect: 'fade',
            speed: 1000
        });
    }
    // Products Swipers
    const productConfig = {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        breakpoints: { 480: { slidesPerView: 2 }, 768: { slidesPerView: 3 }, 992: { slidesPerView: 4 } }
    };
    ['newArrivalsSwiper', 'bestSellersSwiper', 'trendingSwiper'].forEach(id => {
        const el = document.getElementById(id);
        if (el) new Swiper(el, productConfig);
    });
    // Testimonials Swiper
    if (document.getElementById('testimonialsSwiper')) {
        new Swiper('#testimonialsSwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: { el: '.swiper-pagination', clickable: true },
            breakpoints: { 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 } },
            autoplay: { delay: 4000, disableOnInteraction: false }
        });
    }

    // Initial renders
    const newArrivals = LUXORA_PRODUCTS.filter(p => p.isNew).slice(0, 8);
    const bestSellers = LUXORA_PRODUCTS.filter(p => p.isBestSeller).slice(0, 8);
    const trending = [...LUXORA_PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8);
    renderProductsInGrid(document.getElementById('newArrivalsGrid'), newArrivals, true);
    renderProductsInGrid(document.getElementById('bestSellersGrid'), bestSellers, true);
    renderProductsInGrid(document.getElementById('trendingGrid'), trending, true);

    // Navigation from hash
    const initialPage = window.location.hash.slice(1) || 'home';
    navigateTo(initialPage);
    if (initialPage === 'shop') renderShopProducts();
    else if (initialPage === 'men') renderCategoryProducts('Men');
    else if (initialPage === 'women') renderCategoryProducts('Women');

    // Shop filters
    document.getElementById('shopApplyFilters')?.addEventListener('click', renderShopProducts);
    document.getElementById('shopResetFilters')?.addEventListener('click', function() {
        document.getElementById('shopCategoryFilter').value = 'all';
        document.getElementById('shopPriceRange').value = '100000';
        document.getElementById('shopPriceDisplay').textContent = '₹1,00,000';
        document.getElementById('shopSortBy').value = 'popularity';
        renderShopProducts();
    });
    document.getElementById('shopPriceRange')?.addEventListener('input', function() {
        document.getElementById('shopPriceDisplay').textContent = '₹' + parseInt(this.value).toLocaleString(
        'en-IN');
    });
    document.getElementById('shopSortBy')?.addEventListener('change', renderShopProducts);
    document.getElementById('shopCategoryFilter')?.addEventListener('change', renderShopProducts);

    // Cart badge init
    Cart.updateBadge();
    Wishlist.updateBadge();

    // Cursor glow
    const glow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', function(e) {
        if (glow) {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }
    });

    console.log('✨ LUXORA — Luxury Redefined');
    console.log('🛍️  ' + LUXORA_PRODUCTS.length + ' luxury products loaded');
});

// Hash change routing
window.addEventListener('hashchange', function() {
    const page = window.location.hash.slice(1) || 'home';
    navigateTo(page);
});