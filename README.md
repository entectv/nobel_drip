# ☕ Noble Drip - Futuristic SaaS Coffee Marketplace

## 🚀 Overview

Noble Drip is a revolutionary multi-vendor coffee marketplace platform designed for the Egyptian market. Built with cutting-edge technology and a futuristic AI-inspired design, it transforms the traditional coffee trade into a transparent, efficient digital ecosystem.

## ✨ Key Features

### 🏠 **Home Page**
- 3D animated floating coffee beans
- Live coffee ticker (stock market style)
- Animated market statistics counters
- Noble Coffee Index indicator
- Featured products with 3D hover effects

### 📖 **Our Story**
- Compelling narrative about Egyptian coffee market challenges
- Vision for digital transformation
- Movement-focused storytelling

### 🏢 **About Us**
- Albadry Institutions showcase
- Professional image placeholder
- Futuristic minimal design

### 🛍️ **Marketplace**
- Multi-vendor system with premium design
- Categories: Green Coffee, Roasted Coffee, Specialty, Espresso, Machines, Tools
- 3D hover animations on product cards
- Verified badge system
- Commission logic (Green: +1 EGP/kg, Roasted: +3 EGP, Others: 1%)
- Cash on Delivery payment

### 👥 **Suppliers System**
- Governorate-based supplier management
- Free vs Paid package tiers
- Wallet system with automatic commission deduction
- Product auto-disable on zero balance
- Supplier approval workflow

### 📚 **Courses Section**
- Coffee academy course listings
- Booking system
- Cash on attendance payment
- Academy management interface

### 📈 **Coffee Exchange**
- Stock-market style dashboard
- Live animated price ticker
- Daily, weekly, monthly price changes
- Noble Coffee Index
- Admin price control

### 🔔 **Notification System**
- Real-time popup notifications
- Multiple notification types (orders, wallet, suppliers, courses, prices)
- Email & WhatsApp integration ready

### 🤖 **WhatsApp Automation**
- Automatic invoice generation
- Customer & supplier WhatsApp notifications
- API key management
- Toggle controls

### 🎫 **Discount Coupons**
- Create coupons with percentage or fixed amounts
- Expiration dates and usage limits
- Category-specific applications
- Enable/disable toggles

### 👑 **Super Admin Dashboard**
- Theme control (colors, glow intensity, dark mode)
- Commission management
- Supplier approval system
- Wallet management
- Coffee Exchange price control
- Governorate management
- Product moderation
- Sales & revenue analytics
- User management
- Notification management
- Coupon management
- WhatsApp & Gmail API settings
- Badge verification control
- Automation toggles

## 🎨 Design Features

- **AI Blue Purple Gradient Theme**
- **Glassmorphism UI**
- **3D Floating Elements**
- **Neon Glow Effects**
- **Smooth Transitions**
- **Parallax Scrolling**
- **Animated Counters**
- **Dark Mode Default**
- **Modern 2026 UI**
- **No Traditional E-commerce Look**

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Design**: Custom CSS with CSS Variables
- **Animations**: CSS Keyframes & JavaScript
- **Storage**: LocalStorage for data persistence
- **Responsive**: Mobile-first design

## 📁 Project Structure

```
noble-drip/
├── css/
│   └── styles.css          # Global styles & animations
├── js/
│   └── app.js              # Main application logic
├── admin/
│   └── dashboard.html      # Admin dashboard
├── images/                 # Image assets
├── pages/                  # Additional pages
├── components/             # Reusable components
├── data/                   # Data files
├── index.html              # Main landing page
├── README.md               # Documentation
└── todo.md                 # Development tasks
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Open `index.html` in your browser

### Development Server

For development with live reload:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 🎯 Core Modules

### AppState
Central application state management
- Current page tracking
- User session
- Shopping cart
- Notifications
- Coffee prices
- Noble Index

### Utils
Utility functions for:
- Currency formatting
- Percentage formatting
- ID generation
- Debouncing
- LocalStorage operations

### AnimationController
Manages all animations:
- Counter animations
- Parallax effects
- 3D tilt effects
- Smooth scrolling

### NotificationSystem
Handles notifications:
- Popup notifications
- Notification list
- Read/unread status
- LocalStorage persistence

### CoffeeExchange
Real-time coffee market data:
- Price updates
- UI refresh
- Ticker animation
- Price change calculations

### Marketplace
Product management:
- Product rendering
- Category filtering
- Cart management
- Commission calculation

### Suppliers
Supplier system:
- Supplier profiles
- Profile rendering
- Governorate management

### Courses
Course booking system:
- Course listings
- Booking functionality
- Academy management

### AdminDashboard
Admin panel features:
- Statistics display
- Chart initialization
- Settings management

## 🔧 Configuration

### Theme Colors
Edit CSS variables in `css/styles.css`:

```css
:root {
    --primary-blue: #4F46E5;
    --primary-purple: #7C3AED;
    --primary-pink: #EC4899;
    --accent-cyan: #06B6D4;
    /* ... more variables */
}
```

### Commission Rates
Edit in `js/app.js`:

```javascript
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
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🔐 Security Features

- Role-based access control
- Session management
- Secure authentication (ready for backend integration)
- Admin-only areas
- Supplier approval workflow

## 🌐 Integration Ready

The application is designed for easy integration with:
- Backend APIs (Node.js, Python, PHP)
- Databases (MongoDB, PostgreSQL, MySQL)
- Payment gateways (ready for Cash on Delivery expansion)
- WhatsApp Business API
- Email services (Gmail SMTP)
- Analytics platforms

## 📊 Analytics

Built-in analytics tracking for:
- Total sales
- Order count
- Active suppliers
- Revenue tracking
- User engagement

## 🎓 Learning Resources

- Modern CSS techniques
- JavaScript ES6+ features
- Glassmorphism design
- 3D CSS transforms
- Animation best practices
- Responsive design principles

## 🤝 Contributing

This is a demonstration project. For production deployment:
1. Implement backend API
2. Add database integration
3. Set up authentication server
4. Configure payment gateway
5. Deploy to cloud hosting

## 📄 License

This project is created as a demonstration. All rights reserved.

## 👥 Created By

**Noble Drip Team**
An initiative by Albadry Institutions

## 📞 Contact

For inquiries and support:
- Email: info@nobledrip.eg
- Website: www.nobledrip.eg

---

**Built with ❤️ for the Egyptian Coffee Community**