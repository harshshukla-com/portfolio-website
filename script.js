// ==================== Firebase Initialization ====================
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDe25O1SmPM2Jc1fcI_yRhtAYGg0FLdS9U",
  authDomain: "portfolio-271a5.firebaseapp.com",
  projectId: "portfolio-271a5",
  storageBucket: "portfolio-271a5.firebasestorage.app",
  messagingSenderId: "380917469101",
  appId: "1:380917469101:web:d784a145fe96544af29b24",
  measurementId: "G-ZB4HSFEQR2"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ==================== Mobile Navigation ==================== 
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        hamburger.style.position = 'fixed';
    });
}

// Close mobile menu when a link is clicked
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        }
    });
});

// ==================== Contact Form ==================== 
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const message = contactForm.querySelector('textarea').value;

        // Simple validation
        if (name.trim() === '' || email.trim() === '' || subject.trim() === '' || message.trim() === '') {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // You can replace this with actual form submission to a backend service
        console.log({
            name: name,
            email: email,
            subject: subject,
            message: message
        });

        // Show success message
        alert('Thank you for your message! I will get back to you soon.');

        // Reset form
        contactForm.reset();
    });
}

// ==================== Smooth Scroll Enhancement ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Scroll Effects & Animations ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.project-card, .skill-category, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ==================== Navbar Active Link ==================== 
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.style.color = 'var(--primary-color)';
        } else {
            item.style.color = 'var(--text-dark)';
        }
    });
});

// ==================== Project Links ==================== 
const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert('This is a demo. In a real website, this would link to your project details or GitHub repository.');
    });
});

// ==================== Counter Animation ==================== 
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 10);
}

// Animate stats when they come into view
const statNumbers = document.querySelectorAll('.stat h3');
let hasAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            statNumbers.forEach(stat => {
                const number = parseInt(stat.textContent);
                animateCounter(stat, number);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) {
    statsObserver.observe(aboutStats);
}

// ==================== Typing Animation for Hero ==================== 
const roles = ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Tech Enthusiast'];
let roleIndex = 0;

function rotateRoles() {
    const subtitleElement = document.querySelector('.hero-subtitle');
    if (subtitleElement) {
        let charIndex = 0;
        const currentRole = roles[roleIndex];

        function type() {
            if (charIndex < currentRole.length) {
                subtitleElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                setTimeout(type, 50);
            } else {
                setTimeout(() => {
                    roleIndex = (roleIndex + 1) % roles.length;
                    charIndex = 0;
                    erase();
                }, 2000);
            }
        }

        function erase() {
            if (charIndex > 0) {
                subtitleElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 30);
            } else {
                type();
            }
        }

        type();
    }
}

// Start typing animation when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', rotateRoles);
} else {
    rotateRoles();
}

// ==================== Theme Toggle (Optional) ==================== 
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

function toggleTheme() {
    const htmlElement = document.documentElement;
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';

    if (isDark) {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeIcon.className = 'fas fa-moon';
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeIcon.className = 'fas fa-sun';
    }
}

// Load theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fas fa-sun';
} else {
    themeIcon.className = 'fas fa-moon';
}

// Add click event listener
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// ==================== Console Message ==================== 
console.log('%cHello! 👋', 'font-size: 2em; color: #6366f1;');
console.log('%cWelcome to my portfolio website!', 'font-size: 1.5em; color: #6366f1;');
console.log('%cLooking for more? Feel free to reach out! 📧', 'font-size: 1em; color: #ec4899;');
