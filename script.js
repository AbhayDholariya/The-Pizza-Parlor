// --- Common Header & Footer HTML ---
const commonHeader = `
    <nav>
        <a href="index.html" class="brand-logo">
            <i class="fas fa-pizza-slice"></i>
            THE PIZZA <span>PARLOR</span>
        </a>
        
        <ul class="nav-links">
            <li><a href="index.html" id="nav-home">Home</a></li>
            <li><a href="menu.html" id="nav-menu">Menu</a></li>
            <li><a href="franchise-enquiry.html" id="nav-franchise">Franchise Enquiry</a></li>
            <li><a href="contact.html" id="nav-contact">Contact Us</a></li>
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
        if (e.target.classList.contains('btn-primary') && e.target.textContent.trim() === 'Order Now') {
            alert('Your order has been placed successfully! 🍕\nThank you for choosing The Pizza Parlor.');
        }
        if (e.target.classList.contains('btn-yellow') && e.target.textContent.trim() === 'Order Now') {
             alert('Your order has been placed successfully! 🍕\nThank you for choosing The Pizza Parlor.');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // --- Menu Filtering Logic ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const pizzaCards = document.querySelectorAll('.pizza-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const category = btn.getAttribute('data-category');

                pizzaCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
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

    // --- Search Functionality (Mock) ---
    const searchInput = document.getElementById('menu-search');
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
    
    // Franchise Form
    const franchiseForm = document.getElementById('franchise-form');
    if (franchiseForm) {
        franchiseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            
            if (phone.length < 10) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            alert(`Thank you, ${name}! Your franchise enquiry has been submitted. Our team will contact you shortly.`);
            franchiseForm.reset();
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Message sent! Thank you ${name}, we will get back to you soon.`);
            contactForm.reset();
        });
    }

    // Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const name = email.split('@')[0]; // Simple mock name extraction
            
            // Save mock user to localStorage
            localStorage.setItem('pizzaUser', JSON.stringify({ name: name, email: email }));
            
            alert(`Welcome back, ${name}! Redirecting to home...`);
            window.location.href = 'index.html';
        });
    }

    // Signup Form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            // Save mock user to localStorage
            localStorage.setItem('pizzaUser', JSON.stringify({ name: fullname, email: email }));

            alert(`Account created successfully for ${fullname}! Redirecting to home...`);
            window.location.href = 'index.html';
        });
    }

    // --- Smooth Scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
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
