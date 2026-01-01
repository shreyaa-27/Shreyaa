// Continuous Dots Trail Cursor
const cursorMain = document.querySelector('.cursor-main');
const trailContainer = document.querySelector('.cursor-trail-container');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let trailHistory = [];
let lastMouseMoveTime = Date.now();
let mouseMoveTimer = null;
const maxTrailLength = 12;
const colors = ['#0066ff', '#9333ea', '#ec4899', '#f97316', '#10b981', '#eab308'];
const dotSpacing = 15;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    lastMouseMoveTime = Date.now();
    
    if (cursorMain) {
        cursorMain.classList.add('active');
    }
    
    // Clear any existing fade timer
    if (mouseMoveTimer) {
        clearTimeout(mouseMoveTimer);
    }
    
    // Add point to trail history
    trailHistory.push({ x: mouseX, y: mouseY, time: Date.now() });
    
    // Keep only recent points
    if (trailHistory.length > maxTrailLength) {
        trailHistory.shift();
    }
    
    // Remove old dots
    const oldDots = trailContainer.querySelectorAll('.cursor-trail-dot');
    oldDots.forEach(dot => dot.remove());
    
    // Create new trail dots
    trailHistory.forEach((point, index) => {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        const colorIndex = index % colors.length;
        dot.style.background = colors[colorIndex];
        dot.style.left = point.x + 'px';
        dot.style.top = point.y + 'px';
        dot.style.opacity = (index + 1) / trailHistory.length * 0.8;
        dot.style.width = (10 - (index * 0.4)) + 'px';
        dot.style.height = (10 - (index * 0.4)) + 'px';
        trailContainer.appendChild(dot);
    });
    
    // Set timer to fade out dots if mouse stops
    mouseMoveTimer = setTimeout(() => {
        fadeOutTrail();
    }, 150);
});

function fadeOutTrail() {
    const dots = trailContainer.querySelectorAll('.cursor-trail-dot');
    dots.forEach((dot, index) => {
        setTimeout(() => {
            dot.style.transition = 'opacity 0.3s ease';
            dot.style.opacity = '0';
            setTimeout(() => {
                dot.remove();
            }, 300);
        }, index * 20);
    });
    trailHistory = [];
}

// Smooth cursor animation
function animateCursor() {
    if (cursorMain) {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        
        cursorMain.style.left = cursorX + 'px';
        cursorMain.style.top = cursorY + 'px';
        
        // Check if hovering over interactive elements
        const hoverElements = document.querySelectorAll('a, button, .build-card, .journey-card, .knowledge-card, .contact-card, .social-link-creative, .terminal-submit');
        let isHovering = false;
        
        hoverElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (mouseX >= rect.left && mouseX <= rect.right && 
                mouseY >= rect.top && mouseY <= rect.bottom) {
                isHovering = true;
            }
        });
        
        if (isHovering) {
            cursorMain.classList.add('hover');
        } else {
            cursorMain.classList.remove('hover');
        }
    }
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Check if mouse has stopped moving
setInterval(() => {
    const now = Date.now();
    const timeSinceLastMove = now - lastMouseMoveTime;
    
    // If mouse hasn't moved for 200ms, fade out trail
    if (timeSinceLastMove > 200 && trailHistory.length > 0) {
        fadeOutTrail();
    }
}, 100);

// Hide cursor when mouse leaves window
document.addEventListener('mouseleave', () => {
    if (cursorMain) {
        cursorMain.style.opacity = '0';
        cursorMain.classList.remove('active');
    }
    const dots = trailContainer.querySelectorAll('.cursor-trail-dot');
    dots.forEach(dot => dot.remove());
    trailHistory = [];
});

document.addEventListener('mouseenter', () => {
    if (cursorMain) {
        cursorMain.style.opacity = '1';
        cursorMain.classList.add('active');
    }
});

// AI Prompt Typing Animation
const aiPrompts = [
    "Building innovative solutions...",
    "Processing creative ideas...",
    "Optimizing performance metrics...",
    "Analyzing user patterns...",
    "Generating code solutions...",
    "Training neural networks...",
    "Compiling project assets...",
    "Deploying to production..."
];

let currentPromptIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingElement = document.querySelector('.typing-text');

function typeAI() {
    if (!typingElement) return;
    
    const currentPrompt = aiPrompts[currentPromptIndex];
    
    if (!isDeleting && currentCharIndex < currentPrompt.length) {
        typingElement.textContent = currentPrompt.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        setTimeout(typeAI, 50);
    } else if (isDeleting && currentCharIndex > 0) {
        typingElement.textContent = currentPrompt.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        setTimeout(typeAI, 30);
    } else if (!isDeleting && currentCharIndex === currentPrompt.length) {
        setTimeout(() => {
            isDeleting = true;
            typeAI();
        }, 2000);
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPromptIndex = (currentPromptIndex + 1) % aiPrompts.length;
        setTimeout(typeAI, 500);
    }
}

if (typingElement) {
    typeAI();
}

// GPU Bar Animations
function animateGPUBars() {
    const gpuFills = document.querySelectorAll('.gpu-fill');
    gpuFills.forEach(fill => {
        const usage = fill.getAttribute('data-usage');
        if (usage) {
            fill.style.width = usage + '%';
            
            // Animate percentage changes
            const percentElement = fill.closest('.gpu-bar-container').querySelector('.gpu-percent');
            if (percentElement) {
                let currentPercent = 0;
                const targetPercent = parseInt(usage);
                const interval = setInterval(() => {
                    if (currentPercent < targetPercent) {
                        currentPercent += 2;
                        percentElement.textContent = currentPercent + '%';
                    } else {
                        clearInterval(interval);
                    }
                }, 30);
            }
        }
    });
}

// Matrix Code Rain Effect
const canvas = document.getElementById('matrix-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?";
    const matrixArray = matrix.split("");
    
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    const drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(248, 250, 252, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0066ff';
        ctx.font = fontSize + 'px JetBrains Mono';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 35);
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize GPU animations
setTimeout(animateGPUBars, 1000);

// Navigation scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.background = 'rgba(248, 250, 252, 0.7)';
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(248, 250, 252, 0.6)';
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe build cards
document.querySelectorAll('.build-card').forEach(card => {
    observer.observe(card);
});

// Observe adventure items
document.querySelectorAll('.adventure-item').forEach(item => {
    observer.observe(item);
});

// Observe knowledge cards
document.querySelectorAll('.knowledge-card').forEach(card => {
    observer.observe(card);
});

// Observe skill items
document.querySelectorAll('.skill-item').forEach(item => {
    observer.observe(item);
});

// Observe experience items
document.querySelectorAll('.experience-item').forEach(item => {
    observer.observe(item);
});

// Animate skill bars
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.skill-fill');
            if (progressBar) {
                const width = progressBar.getAttribute('data-level');
                progressBar.style.width = width + '%';
                entry.target.classList.add('visible');
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item').forEach(item => {
    skillObserver.observe(item);
});

// Animate skill tags with stagger
const skillTagsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const tags = entry.target.querySelectorAll('.skill-tag');
            tags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.classList.add('visible');
                }, index * 50);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-tags').forEach(container => {
    skillTagsObserver.observe(container);
});

// Counter animation for stats
const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            animateCounter(counter);
            statsObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.mini-stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// Contact Card Flip Functionality
const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach(card => {
    card.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
});

// Form submission - Creative Terminal Form
const creativeForm = document.querySelector('.connect-form-creative');
if (creativeForm) {
    creativeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = creativeForm.querySelector('input[type="text"]').value;
        const email = creativeForm.querySelector('input[type="email"]').value;
        
        if (name && email) {
            // Show success message in terminal style
            const submitBtn = creativeForm.querySelector('.terminal-submit');
            const originalText = submitBtn.innerHTML;
            const statusIndicator = document.querySelector('.status-indicator');
            const terminalStatus = document.querySelector('.terminal-status span');
            
            submitBtn.innerHTML = '<span class="submit-text">message_sent()</span><span class="submit-icon"><i class="fas fa-check"></i></span>';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #00d4ff 100%)';
            
            if (statusIndicator) {
                statusIndicator.style.background = '#10b981';
            }
            if (terminalStatus) {
                terminalStatus.textContent = 'Sent';
                terminalStatus.style.color = '#10b981';
            }
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                if (statusIndicator) {
                    statusIndicator.style.background = '#10b981';
                }
                if (terminalStatus) {
                    terminalStatus.textContent = 'Ready';
                    terminalStatus.style.color = '#10b981';
                }
                creativeForm.reset();
            }, 3000);
        }
    });
}

// Old form submission (if exists)
const contactForm = document.querySelector('.connect-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        
        if (name && email) {
            // Show success message
            const submitBtn = contactForm.querySelector('.form-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #00d4ff 100%)';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 2000);
        }
    });
}

// Add active class to current nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Stagger animations for build cards
window.addEventListener('load', () => {
    const buildCards = document.querySelectorAll('.build-card');
    buildCards.forEach((card, index) => {
        setTimeout(() => {
            observer.observe(card);
        }, index * 100);
    });
    
    // Stagger knowledge cards
    const knowledgeCards = document.querySelectorAll('.knowledge-card');
    knowledgeCards.forEach((card, index) => {
        setTimeout(() => {
            observer.observe(card);
        }, index * 80);
    });
    
    // Stagger adventure items
    const adventureItems = document.querySelectorAll('.adventure-item');
    adventureItems.forEach((item, index) => {
        setTimeout(() => {
            observer.observe(item);
        }, index * 150);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.3;
    }
});

// Add hover effect to build cards
document.querySelectorAll('.build-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.form-submit, .build-link, .social-item').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .form-submit, .build-link, .social-item {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: var(--primary);
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
let ticking = false;

function updateOnScroll() {
    // All scroll-based updates here
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// Scroll progress indicator removed

// Dynamic GPU usage simulation
setInterval(() => {
    const gpuFills = document.querySelectorAll('.gpu-fill');
    gpuFills.forEach(fill => {
        const currentUsage = parseInt(fill.getAttribute('data-usage'));
        const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
        const newUsage = Math.max(30, Math.min(95, currentUsage + variation));
        fill.setAttribute('data-usage', newUsage);
        fill.style.width = newUsage + '%';
        
        const percentElement = fill.closest('.gpu-bar-container').querySelector('.gpu-percent');
        if (percentElement) {
            percentElement.textContent = newUsage + '%';
        }
    });
}, 3000);
