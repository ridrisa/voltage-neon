// VOLTAGE BRIGHT - BOLD NEON THEME - Main JavaScript

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for nav links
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

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Language toggle
function toggleLanguage() {
    const html = document.documentElement;
    const body = document.body;
    const currentLang = html.getAttribute('lang');
    const currentDir = html.getAttribute('dir');

    if (currentLang === 'ar') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        body.classList.add('ltr');
        document.querySelector('.lang-toggle').textContent = 'عربي';
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        body.classList.remove('ltr');
        document.querySelector('.lang-toggle').textContent = 'EN';
    }
}

// Scroll animations using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animate-on-scroll elements
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
});

// Animate stats on scroll
const statNumbers = document.querySelectorAll('.stat-number');
const animateStats = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const target = entry.target;
            const text = target.textContent;

            // Extract number and suffix
            const match = text.match(/(\d+)(\+|%)?/);
            if (match) {
                const num = parseInt(match[1]);
                const suffix = match[2] || '';
                let current = 0;
                const increment = num / 50;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= num) {
                        target.textContent = num + suffix;
                        clearInterval(timer);
                    } else {
                        target.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            }
        }
    });
};

const statsObserver = new IntersectionObserver(animateStats, { threshold: 0.5 });
statNumbers.forEach(stat => statsObserver.observe(stat));

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Here you would normally send the data to your backend
        console.log('Form submitted:', data);

        // Show success message (you can customize this)
        alert('شكراً لتواصلك معنا! سنرد عليك قريباً.');

        // Reset form
        contactForm.reset();
    });
}

// Portfolio filter (if needed)
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            portfolioCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    if (card.dataset.category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
}

// Neon sign hover effect enhancement
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.product-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
        }
    });

    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.product-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Add smooth transitions to product icons
document.querySelectorAll('.product-icon').forEach(icon => {
    icon.style.transition = 'transform 0.3s ease';
});

// Add parallax effect to hero section (optional)
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
});

// Detect RTL/LTR for animations
const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

// Adjust hover animations based on direction
if (isRTL) {
    document.querySelectorAll('.contact-method').forEach(method => {
        method.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-10px)';
        });
        method.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Prevent form submission on demo
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            console.log('Form Data:', data);

            // Show success message
            const message = document.documentElement.getAttribute('lang') === 'ar'
                ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً 🚀'
                : 'Message sent successfully! We\'ll contact you soon 🚀';

            alert(message);

            // Reset form
            form.reset();
        });
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Console branding
console.log('%c⚡ VOLTAGE BRIGHT ⚡', 'color: #E8FF00; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #E8FF00;');
console.log('%cCrafted with ⚡ in Saudi Arabia', 'color: #FF10F0; font-size: 14px; text-shadow: 0 0 10px #FF10F0;');
console.log('%cWe Build Experiences That Last', 'color: #00D4FF; font-size: 12px; text-shadow: 0 0 10px #00D4FF;');
