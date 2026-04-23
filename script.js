// --- Common Header & Footer HTML ---
const commonHeader = `
    <nav>
        <a href="index.html" class="brand-logo">
            <i class="fas fa-pizza-slice"></i>
            THE PIZZA <span>PARLOR</span>
        </a>
        
        <ul class="nav-links">
            <li><a href="index.html" id="nav-home"><i class="fas fa-home"></i> Home</a></li>
            <li><a href="menu.html" id="nav-menu"><i class="fas fa-utensils"></i> Menu</a></li>
            <li><a href="franchise-enquiry.html" id="nav-franchise"><i class="fas fa-store"></i> Franchise</a></li>
            <li><a href="contact.html" id="nav-contact"><i class="fas fa-envelope"></i> Contact</a></li>
        </ul>

        <div class="search-container">
            <input type="text" placeholder="Search pizzas..." id="menu-search-header">
            <i class="fas fa-search"></i>
        </div>

        <div class="auth-btns" id="header-auth-btns">
            <a href="login.html" class="auth-btn"><i class="fas fa-user"></i> Login</a>
            <a href="signup.html" class="auth-btn"><i class="fas fa-user-plus"></i> Signup</a>
        </div>

        <div class="mobile-menu-btn">
            <i class="fas fa-bars"></i>
        </div>
    </nav>
`;

const commonFooter = `
    <div class="footer-grid">
        <div class="footer-col">
            <h4>About Us</h4>
            <p>The Pizza Parlor is a premium pizza brand committed to quality and taste. We serve the best wood-fired pizzas in town.</p>
            <div class="social-links">
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
            </div>
        </div>
        <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
                <li><a href="menu.html">Menu</a></li>
                <li><a href="franchise-enquiry.html">Franchise</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="#">FAQs</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>Responsibility</h4>
            <ul>
                <li><a href="#">Sustainability</a></li>
                <li><a href="#">Health & Nutrition</a></li>
                <li><a href="#">Community Support</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>Contact Info</h4>
            <p><i class="fas fa-map-marker-alt"></i> 123 Pizza Street, Foodie City, FC 12345</p>
            <p><i class="fas fa-phone"></i> +1 (555) 123-4567</p>
            <p><i class="fas fa-envelope"></i> hello@pizzaparlor.com</p>
        </div>
    </div>
    <div class="footer-bottom">
        <p>&copy; 2026 The Pizza Parlor. All rights reserved. | Crafted for Pizza Lovers</p>
    </div>
`;

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 3D Tilt Effect for Cards ---
    const handleTilt = (e, card) => {
        const cardRect = card.getBoundingClientRect();
        const cardWidth = cardRect.width;
        const cardHeight = cardRect.height;
        const centerX = cardRect.left + cardWidth / 2;
        const centerY = cardRect.top + cardHeight / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateX = (mouseY / (cardHeight / 2)) * -10;
        const rotateY = (mouseX / (cardWidth / 2)) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const resetTilt = (card) => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    const init3DEffects = () => {
        const cards = document.querySelectorAll('.pizza-card, .auth-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => handleTilt(e, card));
            card.addEventListener('mouseleave', () => resetTilt(card));
        });

        // Add floating background elements
        if (!document.querySelector('.background-3d-elements')) {
            const background = document.createElement('div');
            background.className = 'background-3d-elements';
            background.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: -1; overflow: hidden;';
            document.body.appendChild(background);

            const icons = ['🍕', '🍅', '🧀', '🌶️', '🌿'];
            for (let i = 0; i < 15; i++) {
                const item = document.createElement('div');
                item.className = 'floating-item';
                item.textContent = icons[Math.floor(Math.random() * icons.length)];
                item.style.left = `${Math.random() * 100}%`;
                item.style.top = `${Math.random() * 100}%`;
                item.style.animationDelay = `${Math.random() * 5}s`;
                background.appendChild(item);
            }
        }
    };

    init3DEffects();

    // --- Initialize AOS ---
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: false,
            mirror: true
        });
    }

    // --- Inject Header & Footer ---
    const headerEl = document.querySelector('header');
    const footerEl = document.querySelector('footer');
    
    if (headerEl) headerEl.innerHTML = commonHeader;
    if (footerEl) footerEl.innerHTML = commonFooter;

    // --- Active Link Highlighting ---
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksList = {
        'index.html': 'nav-home',
        'menu.html': 'nav-menu',
        'franchise-enquiry.html': 'nav-franchise',
        'contact.html': 'nav-contact'
    };
    
    if (navLinksList[currentPath]) {
        const activeLink = document.getElementById(navLinksList[currentPath]);
        if (activeLink) activeLink.classList.add('active');
    }

    // --- User Login State ---
    const user = JSON.parse(localStorage.getItem('pizzaUser'));
    const authBtnsContainer = document.getElementById('header-auth-btns');
    
    if (user && authBtnsContainer) {
        authBtnsContainer.innerHTML = `
            <div class="user-profile" style="display: flex; align-items: center; gap: 10px;">
                <span style="font-weight: 600; color: var(--primary-red);">Hello, ${user.name}</span>
                <button id="logout-btn" class="auth-btn" style="border: none; background: none; cursor: pointer; color: #888;"><i class="fas fa-sign-out-alt"></i> Logout</button>
            </div>
        `;

        document.getElementById('logout-btn').addEventListener('click', () => {
            localStorage.removeItem('pizzaUser');
            window.location.reload();
        });
    }

    // --- Order Now Alert ---
    document.addEventListener('click', (e) => {
        const target = e.target;
        if ((target.classList.contains('btn-primary') || target.classList.contains('btn-yellow')) && 
            target.textContent.trim() === 'Order Now') {
            alert('Your order has been placed successfully! 🍕\nThank you for choosing The Pizza Parlor.');
        }
    });

    // --- Mobile Menu Toggle ---
    if (headerEl) {
        headerEl.addEventListener('click', (e) => {
            const mobileMenuBtn = e.target.closest('.mobile-menu-btn');
            const navLinks = headerEl.querySelector('.nav-links');
            
            if (mobileMenuBtn && navLinks) {
                navLinks.classList.toggle('show');
                const icon = mobileMenuBtn.querySelector('i');
                if (navLinks.classList.contains('show')) {
                    icon.classList.replace('fa-bars', 'fa-times');
                } else {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });

        document.addEventListener('click', (e) => {
            const navLinks = headerEl.querySelector('.nav-links');
            const mobileMenuBtn = headerEl.querySelector('.mobile-menu-btn');
            if (navLinks && navLinks.classList.contains('show') && !headerEl.contains(e.target)) {
                navLinks.classList.remove('show');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // --- Menu Filtering Logic ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const pizzaCards = document.querySelectorAll('.pizza-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const selectedCategory = btn.getAttribute('data-category');

                pizzaCards.forEach(card => {
                    const cardCategories = card.getAttribute('data-category').split(' ');
                    if (selectedCategory === 'all' || cardCategories.includes(selectedCategory)) {
                        card.style.display = 'block';
                        setTimeout(() => card.style.opacity = '1', 10);
                    } else {
                        card.style.opacity = '0';
                        setTimeout(() => card.style.display = 'none', 300);
                    }
                });
            });
        });
    }

    // --- Search Functionality ---
    const searchInput = document.getElementById('menu-search') || document.getElementById('menu-search-header');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            pizzaCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const desc = card.querySelector('p').textContent.toLowerCase();
                if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // --- Form Validation & Handling ---
    const franchiseForm = document.getElementById('franchise-form');
    if (franchiseForm) {
        franchiseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Thank you, ${name}! Your franchise enquiry has been submitted.`);
            franchiseForm.reset();
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Message sent! Thank you ${name}.`);
            contactForm.reset();
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const name = email.split('@')[0];
            localStorage.setItem('pizzaUser', JSON.stringify({ name: name, email: email }));
            alert(`Welcome back, ${name}!`);
            window.location.href = 'index.html';
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            localStorage.setItem('pizzaUser', JSON.stringify({ name: fullname, email: email }));
            alert(`Account created successfully for ${fullname}!`);
            window.location.href = 'index.html';
        });
    }

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- Header Scroll Effect ---
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '10px 5%';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.padding = '15px 5%';
            header.style.backgroundColor = 'white';
        }
    });
});
