/* ========================================
   Academic Portfolio - Interactive JS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Navbar scroll effect ----
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    const handleScroll = () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on load

    // ---- Hamburger / Mobile Nav ----
    const hamburger = document.getElementById('hamburger');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');

    if (hamburger && mobileOverlay) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('active');
            mobileOverlay.classList.toggle('open', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on overlay link click
        mobileOverlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileOverlay.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- Mobile dropdown toggles ----
    document.querySelectorAll('.mobile-dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const items = toggle.nextElementSibling;
            if (items) {
                const isOpen = items.classList.toggle('open');
                toggle.classList.toggle('expanded', isOpen);
            }
        });
    });

    // ---- Dropdown keyboard accessibility ----
    document.querySelectorAll('.dropdown-toggle').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!expanded));
        });

        // Close dropdown on Escape
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                btn.setAttribute('aria-expanded', 'false');
                btn.focus();
            }
        });
    });

    // ---- Scroll-triggered fade-in animations ----
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const fadeElements = document.querySelectorAll(
        '.profile-card, .about-content, .interest-card, .news-item, .gallery-item, .section-title'
    );

    // Reset animations so IntersectionObserver controls them
    fadeElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        el.style.opacity = '0';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // ---- Active nav link based on current page ----
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // ---- Smooth hover parallax on profile card ----
    const profileCard = document.querySelector('.profile-card');
    if (profileCard && window.matchMedia('(min-width: 768px)').matches) {
        profileCard.addEventListener('mousemove', (e) => {
            const rect = profileCard.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const rotateX = y * -3;
            const rotateY = x * 3;
            profileCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        profileCard.addEventListener('mouseleave', () => {
            profileCard.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
            profileCard.style.transition = 'transform 0.5s ease';
            setTimeout(() => {
                profileCard.style.transition = '';
            }, 500);
        });
    }

    // ---- Console branding ----
    console.log(
        '%c 🎓 Academic Portfolio ',
        'background: linear-gradient(135deg, #6366f1, #4f46e5); color: white; font-size: 14px; padding: 8px 16px; border-radius: 6px; font-weight: bold;'
    );
});
