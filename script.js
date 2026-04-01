document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Reveal animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation initial state to elements
    const animateElements = document.querySelectorAll('.s-card, .pricing-card, .section-header');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        // Add a slight stagger delay for grid items
        let delay = (index % 3) * 0.15;
        el.style.transition = `all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${delay}s`;
        
        observer.observe(el);
    });

    // Mobile menu toggle logic
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            if(navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#020617';
                navLinks.style.flexDirection = 'column';
                navLinks.style.padding = '1.5rem 0';
                navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                navLinks.style.gap = '1.5rem';
                
                // Style fix for the mobile button
                const mobileBtn = navLinks.querySelector('.btn-primary-small');
                if(mobileBtn) {
                    mobileBtn.style.display = 'inline-flex';
                    mobileBtn.style.width = 'auto';
                }
            }
        });
    }

    // Pricing Tabs Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const pricingGrids = document.querySelectorAll('.pricing-grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            pricingGrids.forEach(g => g.classList.add('hidden-grid'));

            // Add active classes
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetGrid = document.getElementById(targetId);
            
            if(targetGrid) {
                targetGrid.classList.remove('hidden-grid');
                // Re-trigger animations for the newly visible grid
                const cards = targetGrid.querySelectorAll('.pricing-card');
                cards.forEach((card, index) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50 + (index * 150));
                });
            }
        });
    });
});
