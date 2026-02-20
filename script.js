// GSAP ScrollTrigger Animations
if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Scroll Reveal Effect with Blur, Opacity, and Rotation
    gsap.utils.toArray('.scroll-reveal').forEach((element, index) => {
        gsap.fromTo(element,
            {
                opacity: 0.1,
                filter: 'blur(4px)',
                rotateX: 3,
                y: 50
            },
            {
                opacity: 1,
                filter: 'blur(0px)',
                rotateX: 0,
                y: 0,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    end: 'top 50%',
                    scrub: 1,
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Staggered grid animations (Rules and Events)
    gsap.utils.toArray('.rules-grid, .events-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.rule-card, .event-card');
        gsap.fromTo(cards,
            {
                opacity: 0,
                y: 30,
                scale: 0.9,
                filter: 'blur(10px)'
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: 'blur(0px)',
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: grid,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Highlight boxes animation
    gsap.utils.toArray('.highlight-item').forEach((item, index) => {
        gsap.fromTo(item,
            {
                opacity: 0,
                scale: 0.8,
                y: 30
            },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.2,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Event Modal Logic
function showEventRules(eventId) {
    const modal = document.getElementById('event-modal');
    const rulesSource = document.getElementById(`${eventId}-rules`);

    if (!modal || !rulesSource) return;

    const card = rulesSource.closest('.event-card');
    if (!card) return;

    // Extract content
    const icon = card.querySelector('.event-icon').innerHTML;
    const name = card.querySelector('.event-name').textContent;
    const description = card.querySelector('.event-description').textContent;
    const rules = rulesSource.innerHTML;

    // Inject into modal
    document.getElementById('modal-event-icon').innerHTML = icon;
    document.getElementById('modal-event-name').textContent = name;
    document.getElementById('modal-event-description').textContent = description;
    document.getElementById('modal-event-rules').innerHTML = rules;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // GSAP Entrance (with guard)
    if (typeof gsap !== 'undefined') {
        gsap.fromTo('.modal-content',
            { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' },
            { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.7)' }
        );
    }
}

function closeEventModal() {
    const modal = document.getElementById('event-modal');
    if (!modal) return;

    const closeModalCallback = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (typeof gsap !== 'undefined') {
        gsap.to('.modal-content', {
            opacity: 0,
            scale: 0.8,
            y: 50,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: closeModalCallback
        });
    } else {
        closeModalCallback();
    }
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('event-modal');
    if (e.target === modal) {
        closeEventModal();
    }
});

// Close modal on Escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeEventModal();
    }
});

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
    } else {
        header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
    }

    lastScroll = currentScroll;
});

// Add intersection observer for fade-in animations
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

// Observe all event cards
document.querySelectorAll('.event-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add particle effect to hero section (optional enhancement)
function createParticle() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.background = 'rgba(102, 126, 234, 0.5)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    particle.style.animation = `float ${5 + Math.random() * 10}s linear infinite`;

    heroSection.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 15000);
}

// Create particles periodically
if (document.querySelector('.hero-section')) {
    setInterval(createParticle, 500);
}

// Add CSS for particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Active navigation highlighting
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Footer Menu Toggle
function toggleFooterMenu() {
    const menu = document.getElementById('footer-menu');
    if (!menu) return;

    const isActive = menu.classList.contains('active');

    if (isActive) {
        // Close menu
        menu.classList.remove('active');
        document.body.style.overflow = '';
    } else {
        // Open menu
        menu.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close footer menu when clicking outside
window.addEventListener('click', (e) => {
    const menu = document.getElementById('footer-menu');
    const menuBtn = document.querySelector('.footer-menu-btn');

    if (menu && menu.classList.contains('active')) {
        if (!menu.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)) {
            toggleFooterMenu();
        }
    }
});

// Close footer menu on Escape key
window.addEventListener('keydown', (e) => {
    const menu = document.getElementById('footer-menu');
    if (e.key === 'Escape' && menu && menu.classList.contains('active')) {
        toggleFooterMenu();
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const menuToggle = document.querySelector('.mobile-menu-toggle');

    if (!navMenu || !menuToggle) return;

    const isActive = navMenu.classList.contains('active');

    if (isActive) {
        // Close menu
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = '';
    } else {
        // Open menu
        navMenu.classList.add('active');
        menuToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close mobile menu when clicking outside
window.addEventListener('click', (e) => {
    const navMenu = document.getElementById('nav-menu');
    const menuToggle = document.querySelector('.mobile-menu-toggle');

    if (navMenu && navMenu.classList.contains('active')) {
        if (!navMenu.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
            toggleMobileMenu();
        }
    }
});

// Close mobile menu on Escape key
window.addEventListener('keydown', (e) => {
    const navMenu = document.getElementById('nav-menu');
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navMenu = document.getElementById('nav-menu');
        if (navMenu && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// Countdown Timer Logic
function initCountdown() {
    const targetDate = new Date('March 13, 2026 00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            // Event has started or passed
            const container = document.querySelector('.countdown-container');
            if (container) {
                container.innerHTML = '<h2 class="event-started">INNOYA 2026 IS LIVE!</h2>';
            }
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update DOM with padded zeros
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
        if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
        if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
        if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
    }

    // Initial update
    updateCountdown();
    // Update every second
    setInterval(updateCountdown, 1000);
}

// Initialize countdown if elements exist
if (document.querySelector('.countdown-container')) {
    initCountdown();
}

