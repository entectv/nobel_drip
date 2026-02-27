/* ========================================
   NOBLE DRIP - MAIN APPLICATION
   Modular JavaScript Architecture
   ======================================== */

// ===== APP STATE =====
const AppState = {
    currentPage: 'home',
    user: null,
    cart: [],
    notifications: [],
    coffeePrices: {
        greenCoffee: 85.50,
        roastedCoffee: 120.00,
        specialtyGreen: 150.00,
        specialtyRoasted: 200.00
    },
    nobleIndex: 138.75
};

// ===== UTILITY FUNCTIONS =====
const Utils = {
    // Format currency
    formatCurrency(amount) {
        return `EGP ${amount.toFixed(2)}`;
    },

    // Format percentage
    formatPercentage(value) {
        const sign = value >= 0 ? '+' : '';
        return `${sign}${value.toFixed(2)}%`;
    },

    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Local storage helpers
    storage: {
        get(key) {
            try {
                return JSON.parse(localStorage.getItem(key));
            } catch {
                return null;
            }
        },
        set(key, value) {
            localStorage.setItem(key, JSON.stringify(value));
        },
        remove(key) {
            localStorage.removeItem(key);
        }
    }
};

// ===== ANIMATION CONTROLLER =====
const AnimationController = {
    // Animate counter
    animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    },

    // Initialize all counters
    initCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.counter);
            this.animateCounter(counter, target);
        });
    },

    // Parallax effect
    initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax-bg');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    },

    // 3D tilt effect
    init3DTilt() {
        const cards = document.querySelectorAll('.product-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    },

    // Smooth scroll
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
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
    }
};

// ===== NOTIFICATION SYSTEM =====
const NotificationSystem = {
    // Show notification popup
    show(type, title, message) {
        const notification = document.createElement('div');
        notification.className = 'notification-popup';
        notification.innerHTML = `
            <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
            <h4 style="margin-bottom: 0.5rem; color: var(--primary-blue);">${title}</h4>
            <p style="color: var(--text-secondary);">${message}</p>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
        
        // Add to notification list
        this.addToList(type, title, message);
    },

    // Add to notification list
    addToList(type, title, message) {
        AppState.notifications.push({
            id: Utils.generateId(),
            type,
            title,
            message,
            timestamp: new Date(),
            read: false
        });
        
        Utils.storage.set('notifications', AppState.notifications);
    },

    // Get unread notifications
    getUnread() {
        return AppState.notifications.filter(n => !n.read);
    },

    // Mark as read
    markAsRead(id) {
        const notification = AppState.notifications.find(n => n.id === id);
        if (notification) {
            notification.read = true;
            Utils.storage.set('notifications', AppState.notifications);
        }
    }
};

// ===== COFFEE EXCHANGE =====
const CoffeeExchange = {
    // Update prices with random fluctuation
    updatePrices() {
        Object.keys(AppState.coffeePrices).forEach(key => {
            const currentPrice = AppState.coffeePrices[key];
            const change = (Math.random() - 0.5) * 2; // Random change between -1 and +1
            AppState.coffeePrices[key] = Math.max(50, currentPrice + change);
        });
        
        // Update Noble Index
        const avgPrice = Object.values(AppState.coffeePrices).reduce((a, b) => a + b, 0) / 4;
        AppState.nobleIndex = avgPrice * 1.5;
        
        this.updateUI();
    },

    // Update exchange UI
    updateUI() {
        const priceElements = document.querySelectorAll('[data-price]');
        priceElements.forEach(element => {
            const type = element.dataset.price;
            const price = AppState.coffeePrices[type];
            if (price) {
                element.textContent = Utils.formatCurrency(price);
            }
        });
        
        const indexElement = document.querySelector('[data-index]');
        if (indexElement) {
            indexElement.textContent = AppState.nobleIndex.toFixed(2);
        }
    },

    // Initialize live ticker
    initTicker() {
        setInterval(() => {
            this.updatePrices();
        }, 5000); // Update every 5 seconds
    },

    // Get price change
    getPriceChange(type) {
        const currentPrice = AppState.coffeePrices[type];
        const previousPrice = currentPrice - (Math.random() - 0.5) * 2;
        const change = ((currentPrice - previousPrice) / previousPrice) * 100;
        return change;
    }
};

// ===== MARKETPLACE =====
const Marketplace = {
    // Sample products data
    products: [
        {
            id: 1,
            name: 'Ethiopian Yirgacheffe Green',
            supplier: 'Cairo Coffee Co.',
            governorate: 'Cairo',
            price: 95.00,
            category: 'Green Coffee',
            rating: 4.8,
            sales: 234,
            verified: true,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400'
        },
        {
            id: 2,
            name: 'Colombian Supremo Roasted',
            supplier: 'Alexandria Beans',
            governorate: 'Alexandria',
            price: 145.00,
            category: 'Roasted Coffee',
            rating: 4.9,
            sales: 567,
            verified: true,
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400'
        },
        {
            id: 3,
            name: 'Specialty Geisha Green',
            supplier: 'Luxury Coffee Egypt',
            governorate: 'Giza',
            price: 280.00,
            category: 'Specialty Green',
            rating: 5.0,
            sales: 89,
            verified: true,
            image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400'
        },
        {
            id: 4,
            name: 'Espresso Blend Dark',
            supplier: 'Nile Valley Coffee',
            governorate: 'Aswan',
            price: 130.00,
            category: 'Espresso',
            rating: 4.7,
            sales: 445,
            verified: false,
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400'
        }
    ],

    // Render products
    renderProducts(category = 'all') {
        const container = document.getElementById('products-container');
        if (!container) return;
        
        const filteredProducts = category === 'all' 
            ? this.products 
            : this.products.filter(p => p.category === category);
        
        container.innerHTML = filteredProducts.map(product => `
            <div class="glass-card product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-supplier">
                        ${product.supplier}
                        ${product.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
                    </p>
                    <p style="color: var(--text-muted); font-size: 0.85rem;">
                        📍 ${product.governorate} | ⭐ ${product.rating} | 🛒 ${product.sales} sales
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                        <span class="product-price">${Utils.formatCurrency(product.price)}</span>
                        <button class="btn btn-primary" onclick="Marketplace.addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Initialize 3D tilt effect
        AnimationController.init3DTilt();
    },

    // Add to cart
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            AppState.cart.push(product);
            Utils.storage.set('cart', AppState.cart);
            NotificationSystem.show('success', 'Added to Cart', `${product.name} has been added to your cart.`);
        }
    },

    // Calculate commission
    calculateCommission(product) {
        const { category, price } = product;
        
        if (category === 'Green Coffee') {
            return 1.00; // 1 EGP per kilo
        } else if (category === 'Roasted Coffee') {
            return 3.00; // 3 EGP
        } else {
            return price * 0.01; // 1% of price
        }
    }
};

// ===== SUPPLIERS =====
const Suppliers = {
    // Sample suppliers data
    suppliers: [
        {
            id: 1,
            name: 'Cairo Coffee Co.',
            logo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200',
            governorate: 'Cairo',
            rating: 4.8,
            sales: 1234,
            verified: true,
            description: 'Premium green coffee importer since 2010'
        },
        {
            id: 2,
            name: 'Alexandria Beans',
            logo: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=200',
            governorate: 'Alexandria',
            rating: 4.6,
            sales: 876,
            verified: true,
            description: 'Fresh roasted coffee delivered daily'
        }
    ],

    // Render suppliers
    renderSuppliers() {
        const container = document.getElementById('suppliers-container');
        if (!container) return;
        
        container.innerHTML = this.suppliers.map(supplier => `
            <div class="glass-card" style="padding: 2rem; text-align: center;">
                <img src="${supplier.logo}" alt="${supplier.name}" style="width: 100px; height: 100px; border-radius: 50%; margin-bottom: 1rem;">
                <h3 style="margin-bottom: 0.5rem;">
                    ${supplier.name}
                    ${supplier.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
                </h3>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">${supplier.description}</p>
                <p style="color: var(--text-muted); font-size: 0.9rem;">
                    📍 ${supplier.governorate} | ⭐ ${supplier.rating} | 🛒 ${supplier.sales} sales
                </p>
                <button class="btn btn-secondary" style="margin-top: 1rem;">View Store</button>
            </div>
        `).join('');
    }
};

// ===== COURSES =====
const Courses = {
    // Sample courses data
    courses: [
        {
            id: 1,
            title: 'Coffee Roasting Masterclass',
            academy: 'Egyptian Coffee Academy',
            duration: '3 days',
            location: 'Cairo',
            price: 2500,
            image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400',
            schedule: 'Every Monday'
        },
        {
            id: 2,
            title: 'Barista Essentials',
            academy: 'Nile Coffee School',
            duration: '2 days',
            location: 'Alexandria',
            price: 1800,
            image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
            schedule: 'Every Wednesday'
        }
    ],

    // Render courses
    renderCourses() {
        const container = document.getElementById('courses-container');
        if (!container) return;
        
        container.innerHTML = this.courses.map(course => `
            <div class="glass-card course-card">
                <img src="${course.image}" alt="${course.title}" class="course-image">
                <div class="course-details">
                    <h3 style="margin-bottom: 0.5rem;">${course.title}</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">${course.academy}</p>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">
                        ⏱️ ${course.duration} | 📍 ${course.location} | 📅 ${course.schedule}
                    </p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="course-price">${Utils.formatCurrency(course.price)}</span>
                        <button class="btn btn-primary" onclick="Courses.bookCourse(${course.id})">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Book course
    bookCourse(courseId) {
        const course = this.courses.find(c => c.id === courseId);
        if (course) {
            NotificationSystem.show('success', 'Course Booked!', 
                `You've successfully booked "${course.title}". Payment will be collected on attendance.`);
        }
    }
};

// ===== ADMIN DASHBOARD =====
const AdminDashboard = {
    // Dashboard stats
    stats: {
        totalSales: 1250000,
        totalOrders: 3456,
        activeSuppliers: 89,
        totalRevenue: 187500
    },

    // Initialize dashboard
    init() {
        this.renderStats();
        this.initCharts();
    },

    // Render stats
    renderStats() {
        const statsContainer = document.getElementById('admin-stats');
        if (!statsContainer) return;
        
        statsContainer.innerHTML = `
            <div class="glass-card stat-card">
                <div class="stat-number" data-counter="${this.stats.totalSales}">0</div>
                <div class="stat-label">Total Sales (EGP)</div>
            </div>
            <div class="glass-card stat-card">
                <div class="stat-number" data-counter="${this.stats.totalOrders}">0</div>
                <div class="stat-label">Total Orders</div>
            </div>
            <div class="glass-card stat-card">
                <div class="stat-number" data-counter="${this.stats.activeSuppliers}">0</div>
                <div class="stat-label">Active Suppliers</div>
            </div>
            <div class="glass-card stat-card">
                <div class="stat-number" data-counter="${this.stats.totalRevenue}">0</div>
                <div class="stat-label">Revenue (EGP)</div>
            </div>
        `;
        
        AnimationController.initCounters();
    },

    // Initialize charts (placeholder for chart library)
    initCharts() {
        // This would integrate with a chart library like Chart.js
        console.log('Charts initialized');
    }
};

// ===== ROUTING =====
const Router = {
    // Navigate to page
    navigate(page) {
        AppState.currentPage = page;
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.style.display = 'none';
        });
        
        // Show target page
        const targetPage = document.getElementById(`page-${page}`);
        if (targetPage) {
            targetPage.style.display = 'block';
            window.scrollTo(0, 0);
        }
        
        // Update active nav
        document.querySelectorAll('.navbar-nav a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${page}`) {
                link.classList.add('active');
            }
        });
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations
    AnimationController.initSmoothScroll();
    AnimationController.initParallax();
    
    // Initialize coffee exchange
    CoffeeExchange.initTicker();
    
    // Initialize marketplace
    Marketplace.renderProducts();
    
    // Initialize suppliers
    Suppliers.renderSuppliers();
    
    // Initialize courses
    Courses.renderCourses();
    
    // Load cart from storage
    const savedCart = Utils.storage.get('cart');
    if (savedCart) {
        AppState.cart = savedCart;
    }
    
    // Load notifications from storage
    const savedNotifications = Utils.storage.get('notifications');
    if (savedNotifications) {
        AppState.notifications = savedNotifications;
    }
    
    // Show welcome notification
    setTimeout(() => {
        NotificationSystem.show('info', 'Welcome to Noble Drip!', 
            'The Digital Infrastructure of the Egyptian Coffee Market');
    }, 1000);
    
    console.log('Noble Drip Application Initialized');
});

// ===== EXPORT FOR GLOBAL ACCESS =====
window.NobleDrip = {
    AppState,
    Utils,
    AnimationController,
    NotificationSystem,
    CoffeeExchange,
    Marketplace,
    Suppliers,
    Courses,
    AdminDashboard,
    Router
};