if (!gsap || !ScrollTrigger) {
    console.error('GSAP or ScrollTrigger not loaded');
}

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden');
        gsap.to(mobileMenu, {
            height: isHidden ? 'auto' : 0,
            opacity: isHidden ? 1 : 0,
            duration: 0.5,
            ease: 'power2.out',
        });
    });
} else {
    console.error('Mobile menu elements not found');
}

// Hero Animations
gsap.timeline()
    .fromTo("#hero-title", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" })
    .fromTo("#hero-tagline", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.8")
    .fromTo("#hero-description", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.7")
    .fromTo("#hero-button", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6")
    .fromTo("#hero-image", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1, ease: "elastic.out(1, 0.5)" }, "-=0.5");

// Section Animations
gsap.utils.toArray('.section-heading').forEach(heading => {
    gsap.fromTo(heading, 
        { opacity: 0, y: 30 }, 
        { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            ease: "power3.out",
            scrollTrigger: { 
                trigger: heading, 
                start: "top 85%", 
                toggleActions: "play none none none" 
            }
        });
});

// Update for horizontal achievements animation
const achievementsGrid = document.getElementById('achievements-grid');
if (achievementsGrid) {
    gsap.fromTo(gsap.utils.toArray('#achievements-grid .section-content'), 
        { opacity: 0, y: 20 }, 
        { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            stagger: 0.15, 
            ease: "power2.out",
            scrollTrigger: { 
                trigger: achievementsGrid, 
                start: "top 85%", 
                toggleActions: "play none none none" 
            }
        });
}

// Skills Progress Bars
ScrollTrigger.create({
    trigger: '#skills',
    start: "top 85%",
    onEnter: () => {
        document.querySelectorAll('.progress-bar').forEach(bar => {
            gsap.to(bar, { 
                width: bar.dataset.width, 
                duration: 2.5, 
                ease: "power3.out" 
            });
        });
    }
});


// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetElement = document.querySelector(anchor.getAttribute('href'));
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            gsap.to(mobileMenu, { height: 0, opacity: 0, duration: 0.5, ease: 'power2.out' });
        }
    });
});


// Image Hover Effects
document.querySelectorAll('.project-img, .profile-img-container').forEach(img => {
    img.addEventListener('mouseenter', () => gsap.to(img, { scale: 1.08, duration: 0.4, ease: "power2.out" }));
    img.addEventListener('mouseleave', () => gsap.to(img, { scale: 1, duration: 0.4, ease: "power2.out" }));
});


// image rotating animation.
 const coinImage = document.getElementById('coin-image');
const images = ['Assests/profile01.png', 'Assests/profile02.png'];
let currentImageIndex = 0;
let isAnimating = false;

coinImage.addEventListener('mouseenter', () => {
    if (!isAnimating) {
        isAnimating = true;
        // Start the first half of the animation
        coinImage.style.animation = 'flipToEdge 0.4s ease-in forwards';
    }
});

coinImage.addEventListener('animationend', (event) => {
    // Check which animation has just finished
    if (event.animationName === 'flipToEdge') {
        // Swap the image instantly when the coin is on its side (90 degrees)
        currentImageIndex = (currentImageIndex + 1) % 2;
        coinImage.src = images[currentImageIndex];

        // Start the second half of the animation
        coinImage.style.animation = 'flipToFull 0.4s ease-out forwards';
    } else if (event.animationName === 'flipToFull') {
        // When the full flip is complete, reset the animation and allow the next hover
        coinImage.style.animation = '';
        isAnimating = false;
    }
});


// Fallback for GSAP
window.addEventListener('load', () => {
    document.querySelectorAll('.section-heading, .section-content, #hero-title, #hero-tagline, #hero-description, #hero-button, #hero-image').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0) scale(1)';
    });
});

// Project Card Scaling and Dots
document.addEventListener('DOMContentLoaded', () => {
    const projectsContainer = document.querySelector('.projects-container');
    const projectCards = document.querySelectorAll('.project-card');
    const dotsContainer = document.querySelector('.dots-container');

    if (!projectsContainer || projectCards.length === 0 || !dotsContainer) {
        console.error('Projects container, cards, or dots container not found');
        return;
    }

    // Generate a dot for each project card
    projectCards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('nav-dot');
        dot.dataset.index = index;
        dot.setAttribute('aria-label', `Go to project ${index + 1}`);
        dotsContainer.appendChild(dot);
    });

    // Function to update the main card and active dot
    let lastUpdateTime = 0;
    const updateMainCard = (targetCard = null) => {
        const now = Date.now();
        if (now - lastUpdateTime < 100 && !targetCard) return; // Debounce scroll updates
        lastUpdateTime = now;

        let closestCard = targetCard;
        let minDistance = Infinity;
        const containerRect = projectsContainer.getBoundingClientRect();
        const containerCenter = containerRect.left + containerRect.width / 2;

        // If no targetCard (e.g., during scroll), find the closest card
        if (!closestCard) {
            projectCards.forEach(card => {
                const cardRect = card.getBoundingClientRect();
                const cardCenter = cardRect.left + cardRect.width / 2;
                const distance = Math.abs(containerCenter - cardCenter);

                if (distance < minDistance) {
                    minDistance = distance;
                    closestCard = card;
                }
            });
        }

        // Reset all cards to default scale and remove main-card class
        projectCards.forEach(card => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: true
            });
            card.classList.remove('main-card');
        });

        // Reset all dots to default state
        document.querySelectorAll('.nav-dot').forEach(dot => {
            dot.classList.remove('active-dot');
        });

        // Scale up the closest or clicked card and highlight corresponding dot
        if (closestCard) {
            gsap.to(closestCard, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: true
            });
            closestCard.classList.add('main-card');

            // Highlight the corresponding dot
            const cardIndex = Array.from(projectCards).indexOf(closestCard);
            const activeDot = dotsContainer.querySelector(`.nav-dot[data-index="${cardIndex}"]`);
            if (activeDot) {
                activeDot.classList.add('active-dot');
            }

            // Debug log
            console.log(`Active card: ${cardIndex}, Distance: ${minDistance}`);
        }
    };

    // Create ScrollTrigger to update on scroll
    ScrollTrigger.create({
        trigger: projectsContainer,
        start: 'top 80%', // Adjusted to trigger earlier
        end: 'bottom 20%', // Adjusted to extend trigger range
        onUpdate: (self) => {
            updateMainCard(); // Call on every scroll update
        },
        onEnter: () => updateMainCard(),
        onEnterBack: () => updateMainCard(),
        scrub: true // Smoothly sync with scroll
    });

    // Initial update
    updateMainCard();

    // Update on window resize
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
        updateMainCard();
    });

    // Add hover, click, and dot click effects
    projectCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('main-card')) {
                gsap.to(card, {
                    scale: 1.03,
                    duration: 0.3,
                    ease: 'power2.out',
                    overwrite: true
                });
            }
        });

        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('main-card')) {
                gsap.to(card, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out',
                    overwrite: true
                });
            } else {
                gsap.to(card, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: 'power2.out',
                    overwrite: true
                });
            }
        });

        // Add click event to make the clicked card the main card
        card.addEventListener('click', () => {
            updateMainCard(card);
            card.scrollIntoView({
                behavior: 'smooth',
                inline: 'center'
            });
        });
    });

    // Add click event to dots
    dotsContainer.querySelectorAll('.nav-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.dataset.index);
            const targetCard = projectCards[index];
            if (targetCard) {
                updateMainCard(targetCard);
                targetCard.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center'
                });
            }
        });
    });
});