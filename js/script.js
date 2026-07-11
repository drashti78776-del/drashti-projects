/**
 * Premium Personal Portfolio JS Framework
 * Includes Loader, Particle Canvas, Mouse Glow, Custom Cursor, Dynamic Typist,
 * Scroll Reveals, Sticky Header, Scroll Metrics, Timelines, Project Filtering,
 * Certificates Lightbox (with zoom/pan), Statistics Counters, GitHub Calendar Mock,
 * Testimonials Carousel, Contact validation & modal notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. PRELOADER & LOADING BAR
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    const loaderBar = document.getElementById('loader-bar');
    const loaderPct = document.getElementById('loader-percentage');
    
    document.body.classList.add('no-scroll');
    
    let currentPct = 0;
    // Simulate loading progress based on DOM resources loading
    const loadInterval = setInterval(() => {
        currentPct += Math.floor(Math.random() * 8) + 4;
        if (currentPct >= 100) {
            currentPct = 100;
            clearInterval(loadInterval);
            
            // Finish loader
            loaderBar.style.width = '100%';
            loaderPct.innerText = '100%';
            
            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.classList.remove('no-scroll');
                // Trigger counters and scroll reveals immediately in case they are already on screen
                handleScrollReveal();
                initCounters();
            }, 400);
        } else {
            loaderBar.style.width = `${currentPct}%`;
            loaderPct.innerText = `${currentPct}%`;
        }
    }, 45);

    // ==========================================================================
    // 2. STICKY NAVBAR & ACTIVE NAVIGATION HIGHLIGHTS
    // ==========================================================================
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    function handleScrollNavbar() {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Active links highlighting
        let currentSectionId = '';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            const secHeight = sec.clientHeight;
            if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', handleScrollNavbar);
    handleScrollNavbar();

    // ==========================================================================
    // 3. MOBILE HAMBURGER MENU
    // ==========================================================================
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuBtn.contains(e.target) && navMenu.classList.contains('active')) {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // ==========================================================================
    // 4. CUSTOM GLOW CURSOR
    // ==========================================================================
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Inner dot moves instantly
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });
    
    // Outer cursor lags slightly for dynamic organic trailing effect
    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Cursor hover actions
    const hoverables = document.querySelectorAll('a, button, .filter-btn, .lightbox-trigger, .github-day');
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorDot.classList.add('cursor-hover');
        });
        item.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorDot.classList.remove('cursor-hover');
        });
    });

    // ==========================================================================
    // 5. SCROLL PROGRESS BAR & PERCENTAGE TAG
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');
    const scrollPercentTag = document.getElementById('scroll-percent-tag');
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPct = windowHeight > 0 ? (window.scrollY / windowHeight) * 100 : 0;
        
        scrollProgress.style.width = `${scrollPct}%`;
        scrollPercentTag.innerText = `${Math.round(scrollPct)}%`;
        
        // Reveal percentage tag when scrolling starts
        if (window.scrollY > 80) {
            scrollPercentTag.classList.add('visible');
            backToTopBtn.classList.add('visible');
        } else {
            scrollPercentTag.classList.remove('visible');
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================================================
    // 6. INTERACTIVE BACKGROUND CANVAS (PARTICLES)
    // ==========================================================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    let particleCount = 70;
    let themeColor = '#3B82F6'; // Default primary blue
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Adapt counts on screens
        if (window.innerWidth < 768) {
            particleCount = 35;
        } else {
            particleCount = 70;
        }
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = document.body.classList.contains('light-mode') ? 'rgba(59, 130, 246, 0.4)' : 'rgba(148, 163, 184, 0.25)';
            ctx.fill();
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce bounds
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Render & update nodes
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        // Draw links between nearby particles
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < maxDist) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    
                    // Transparency decays with distance
                    const alpha = (1 - dist / maxDist) * (document.body.classList.contains('light-mode') ? 0.08 : 0.15);
                    ctx.strokeStyle = document.body.classList.contains('light-mode') ? `rgba(37, 99, 235, ${alpha})` : `rgba(148, 163, 184, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ==========================================================================
    // 7. LIGHT/DARK THEME SWITCHER
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Load persisted preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        themeIcon.className = 'fa-solid fa-sun';
    }
    
    themeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('light-mode')) {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light');
        }
    });

    // ==========================================================================
    // 8. CARD MOUSE-GLOW EFFECT
    // ==========================================================================
    function updateGlowPosition(card, e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    }

    const cards = document.querySelectorAll('.glow-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => updateGlowPosition(card, e));
    });

    // ==========================================================================
    // 9. DYNAMIC TYPING TEXT STATE ENGINE
    // ==========================================================================
    const typingTextEl = document.getElementById('typing-text');
    const roles = ["Web Development Intern", "UI/UX Front End Designer", "Full Stack Explorer", "Systems Enthusiast"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typingLoop() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            charIndex--;
            typingTextEl.innerText = currentRole.substring(0, charIndex);
        } else {
            charIndex++;
            typingTextEl.innerText = currentRole.substring(0, charIndex);
        }
        
        let typistSpeed = isDeleting ? 40 : 80;
        
        if (!isDeleting && charIndex === currentRole.length) {
            // Pause before deleting
            typistSpeed = 1500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typistSpeed = 400; // Small rest before typing next role
        }
        
        setTimeout(typingLoop, typistSpeed);
    }
    
    if (typingTextEl) {
        typingLoop();
    }

    // ==========================================================================
    // 10. SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const skillCards = document.querySelectorAll('.skill-card');
    
    function handleScrollReveal() {
        const triggerBottom = window.innerHeight * 0.9;
        
        // Custom check for CSS reveal animations
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                el.classList.add('active');
            }
        });
        
        // Skills progress loading bar reveal
        skillCards.forEach(card => {
            const rect = card.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                const bar = card.querySelector('.skill-bar');
                const targetPct = bar.getAttribute('data-progress');
                bar.style.width = targetPct;
            }
        });
    }
    
    window.addEventListener('scroll', handleScrollReveal);
    handleScrollReveal(); // Trigger initial on screen loads

    // ==========================================================================
    // 11. PROJECTS CATEGORY FILTER
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active states
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const cardTags = card.getAttribute('data-category');
                
                // Add soft zoom animations out
                card.style.transform = 'scale(0.95)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (category === 'all' || cardTags.includes(category)) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, 250);
            });
        });
    });

    // ==========================================================================
    // 12. DYNAMIC COUNTER INCREMENTER
    // ==========================================================================
    const counterNumbers = document.querySelectorAll('.counter-number');
    let countersAnimated = false;
    
    function initCounters() {
        if (countersAnimated) return;
        
        const statsSection = document.getElementById('counters');
        if (!statsSection) return;
        
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            countersAnimated = true;
            
            counterNumbers.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // Animation runs for 2s
                const stepTime = Math.max(Math.floor(duration / target), 30);
                
                let currentVal = 0;
                const timer = setInterval(() => {
                    currentVal += 1;
                    counter.innerText = currentVal;
                    if (currentVal >= target) {
                        counter.innerText = target;
                        clearInterval(timer);
                    }
                }, stepTime);
            });
        }
    }
    
    window.addEventListener('scroll', initCounters);

    // ==========================================================================
    // 13. TESTIMONIALS SLIDER
    // ==========================================================================
    const track = document.getElementById('testimonials-track');
    if (track) {
        const slides = Array.from(track.children);
        const prevBtn = document.getElementById('prev-testimonial');
        const nextBtn = document.getElementById('next-testimonial');
        const dotsNav = document.getElementById('slider-dots');
        
        let activeSlideIndex = 0;
        let autoRotateTimer;
        
        // Generate slider navigation dots
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
            dot.setAttribute('data-slide', i);
            dotsNav.appendChild(dot);
        });
        
        const dots = Array.from(dotsNav.children);
        
        function moveToSlide(index) {
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            dots[index].classList.add('active');
            activeSlideIndex = index;
        }
        
        function handleNextSlide() {
            const nextIdx = (activeSlideIndex + 1) % slides.length;
            moveToSlide(nextIdx);
        }
        
        function handlePrevSlide() {
            const prevIdx = (activeSlideIndex - 1 + slides.length) % slides.length;
            moveToSlide(prevIdx);
        }
        
        // Arrow button listeners
        nextBtn.addEventListener('click', () => {
            handleNextSlide();
            resetAutoSlider();
        });
        
        prevBtn.addEventListener('click', () => {
            handlePrevSlide();
            resetAutoSlider();
        });
        
        // Dot click triggers
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                moveToSlide(idx);
                resetAutoSlider();
            });
        });
        
        // Auto Rotation
        function startAutoSlider() {
            autoRotateTimer = setInterval(handleNextSlide, 6000);
        }
        
        function resetAutoSlider() {
            clearInterval(autoRotateTimer);
            startAutoSlider();
        }
        
        startAutoSlider();
        
        // Testimonials Drag/Swipe gestures support
        let startX = 0;
        let isDragging = false;
        
        track.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
        });
        
        track.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
        });
        
        track.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            const diffX = e.clientX - startX;
            if (diffX > 50) {
                handlePrevSlide();
                resetAutoSlider();
            } else if (diffX < -50) {
                handleNextSlide();
                resetAutoSlider();
            }
        });

        // For Touch Screen Swipe Actions
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, {passive: true});
        
        track.addEventListener('touchend', (e) => {
            const diffX = e.changedTouches[0].clientX - startX;
            if (diffX > 50) {
                handlePrevSlide();
                resetAutoSlider();
            } else if (diffX < -50) {
                handleNextSlide();
                resetAutoSlider();
            }
        }, {passive: true});
    }

    // ==========================================================================
    // 14. CERTIFICATES LIGHTBOX MODULE (WITH ZOOM & PAN ACTIONS)
    // ==========================================================================
    const lightbox = document.getElementById('lightbox-modal');
    const lightboxTarget = document.getElementById('lightbox-image-target');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxMeta = document.getElementById('lightbox-meta');
    const lightboxDownload = document.getElementById('lightbox-download');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const zoomContainer = document.getElementById('lightbox-zoom-container');
    
    const certCards = Array.from(document.querySelectorAll('.certificate-card'));
    let activeCertIdx = 0;
    
    // Zoom and pan coordinate dynamics
    let zoomScale = 1;
    let panX = 0, panY = 0;
    let startPanX = 0, startPanY = 0;
    let isPanning = false;

    function renderCert(index) {
        const card = certCards[index];
        const title = card.getAttribute('data-title');
        const issuer = card.getAttribute('data-issuer');
        const date = card.getAttribute('data-date');
        const fileUrl = card.getAttribute('data-file');
        
        // Try cloning SVG or IMG inside .cert-image-mock
        const mediaMock = card.querySelector('.cert-image-mock');
        const mediaElement = (mediaMock.querySelector('.cert-svg') || mediaMock.querySelector('.cert-img') || mediaMock.firstElementChild).cloneNode(true);
        
        // Reset Zoom parameters
        zoomScale = 1;
        panX = 0;
        panY = 0;
        applyZoomTransform();
        
        lightboxTarget.innerHTML = '';
        lightboxTarget.appendChild(mediaElement);
        
        lightboxTitle.innerText = title;
        lightboxMeta.innerText = `${issuer} • ${date}`;
        
        if (lightboxDownload && fileUrl) {
            lightboxDownload.setAttribute('href', fileUrl);
            lightboxDownload.style.display = 'inline-flex';
        } else if (lightboxDownload) {
            lightboxDownload.style.display = 'none';
        }
        
        activeCertIdx = index;
    }
    
    function applyZoomTransform() {
        lightboxTarget.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
    }
    
    certCards.forEach((card, idx) => {
        card.addEventListener('click', () => {
            renderCert(idx);
            lightbox.classList.add('active');
            document.body.classList.add('no-scroll');
        });
    });
    
    function dismissLightbox() {
        lightbox.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
    
    lightboxClose.addEventListener('click', dismissLightbox);
    
    // Next/Prev Triggers
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextIdx = (activeCertIdx + 1) % certCards.length;
        renderCert(nextIdx);
    });
    
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        const prevIdx = (activeCertIdx - 1 + certCards.length) % certCards.length;
        renderCert(prevIdx);
    });

    // Close lightbox on clicking dark background layout
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === zoomContainer) {
            dismissLightbox();
        }
    });
    
    // Double click to toggle Zoom
    zoomContainer.addEventListener('dblclick', () => {
        if (zoomScale === 1) {
            zoomScale = 2.2;
        } else {
            zoomScale = 1;
            panX = 0;
            panY = 0;
        }
        applyZoomTransform();
    });

    // Pan gestures logic when zoomed
    zoomContainer.addEventListener('mousedown', (e) => {
        if (zoomScale <= 1) return;
        isPanning = true;
        startPanX = e.clientX - panX;
        startPanY = e.clientY - panY;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isPanning || zoomScale <= 1) return;
        panX = e.clientX - startPanX;
        panY = e.clientY - startPanY;
        applyZoomTransform();
    });

    window.addEventListener('mouseup', () => {
        isPanning = false;
    });

    // Touch support for Pan / Pinch
    let initialTouchDist = 0;
    zoomContainer.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1 && zoomScale > 1) {
            isPanning = true;
            startPanX = e.touches[0].clientX - panX;
            startPanY = e.touches[0].clientY - panY;
        } else if (e.touches.length === 2) {
            // Touch pinch zoom start
            initialTouchDist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
        }
    }, {passive: true});

    zoomContainer.addEventListener('touchmove', (e) => {
        if (isPanning && e.touches.length === 1 && zoomScale > 1) {
            panX = e.touches[0].clientX - startPanX;
            panY = e.touches[0].clientY - startPanY;
            applyZoomTransform();
        } else if (e.touches.length === 2) {
            // Pinch zooms dynamically
            const currentDist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            const factor = currentDist / initialTouchDist;
            zoomScale = Math.min(Math.max(zoomScale * factor, 1), 3);
            applyZoomTransform();
            initialTouchDist = currentDist;
        }
    }, {passive: true});

    zoomContainer.addEventListener('touchend', () => {
        isPanning = false;
    });

    // Keyboard support - Escape to dismiss, Arrow keys to navigate
    window.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') {
            dismissLightbox();
        } else if (e.key === 'ArrowRight') {
            const nextIdx = (activeCertIdx + 1) % certCards.length;
            renderCert(nextIdx);
        } else if (e.key === 'ArrowLeft') {
            const prevIdx = (activeCertIdx - 1 + certCards.length) % certCards.length;
            renderCert(prevIdx);
        }
    });

    // ==========================================================================
    // 15. GITHUB CONTRIBUTION CALENDAR MOCK GRID (BONUS)
    // ==========================================================================
    const gitGrid = document.getElementById('github-grid');
    const detailsContainer = document.getElementById('github-commit-details');
    const detailsText = document.getElementById('github-details-text');
    
    // Generate dates calendar logs (approx. 53 weeks)
    const totalDays = 53 * 7;
    const levelPercentages = [0.65, 0.15, 0.1, 0.07, 0.03]; // weights of commit frequencies
    
    // Create random grids of activity
    for (let i = 0; i < totalDays; i++) {
        const day = document.createElement('div');
        day.className = 'github-day';
        
        // Pick random commit level
        const rand = Math.random();
        let level = 0;
        if (rand < levelPercentages[0]) level = 0;
        else if (rand < levelPercentages[0] + levelPercentages[1]) level = 1;
        else if (rand < levelPercentages[0] + levelPercentages[1] + levelPercentages[2]) level = 2;
        else if (rand < levelPercentages[0] + levelPercentages[1] + levelPercentages[2] + levelPercentages[3]) level = 3;
        else level = 4;
        
        day.classList.add(`level-${level}`);
        
        // Generate mock commit quantity counts
        let commitQuantity = 0;
        if (level === 1) commitQuantity = Math.floor(Math.random() * 2) + 1;
        else if (level === 2) commitQuantity = Math.floor(Math.random() * 3) + 3;
        else if (level === 3) commitQuantity = Math.floor(Math.random() * 4) + 6;
        else if (level === 4) commitQuantity = Math.floor(Math.random() * 6) + 10;
        
        // Build mock dates offsets back from current local date
        const dateObj = new Date();
        dateObj.setDate(dateObj.getDate() - (totalDays - i));
        
        const dateStr = dateObj.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        day.setAttribute('data-commits', commitQuantity);
        day.setAttribute('data-date', dateStr);
        
        day.addEventListener('click', () => {
            detailsContainer.classList.remove('hidden');
            if (commitQuantity > 0) {
                detailsText.innerHTML = `<strong>${commitQuantity} commits</strong> on ${dateStr}`;
            } else {
                detailsText.innerHTML = `No commits submitted on ${dateStr}`;
            }
        });
        
        gitGrid.appendChild(day);
    }

    // ==========================================================================
    // 16. CONTACT FORM CLIENT-SIDE VALIDATION & NOTIFICATION MODAL
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formName = document.getElementById('form-name');
    const formEmail = document.getElementById('form-email');
    const formSubject = document.getElementById('form-subject');
    const formMessage = document.getElementById('form-message');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }
    
    function setInvalid(element, isInvalid) {
        const group = element.closest('.form-group');
        if (isInvalid) {
            group.classList.add('invalid');
        } else {
            group.classList.remove('invalid');
        }
    }
    
    // Realtime input check listeners
    formName.addEventListener('input', () => setInvalid(formName, formName.value.trim() === ''));
    formEmail.addEventListener('input', () => setInvalid(formEmail, !validateEmail(formEmail.value.trim())));
    formSubject.addEventListener('input', () => setInvalid(formSubject, formSubject.value.trim() === ''));
    formMessage.addEventListener('input', () => setInvalid(formMessage, formMessage.value.trim() === ''));
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        // Name check
        if (formName.value.trim() === '') {
            setInvalid(formName, true);
            isFormValid = false;
        } else {
            setInvalid(formName, false);
        }
        
        // Email check
        if (!validateEmail(formEmail.value.trim())) {
            setInvalid(formEmail, true);
            isFormValid = false;
        } else {
            setInvalid(formEmail, false);
        }
        
        // Subject check
        if (formSubject.value.trim() === '') {
            setInvalid(formSubject, true);
            isFormValid = false;
        } else {
            setInvalid(formSubject, false);
        }
        
        // Message check
        if (formMessage.value.trim() === '') {
            setInvalid(formMessage, true);
            isFormValid = false;
        } else {
            setInvalid(formMessage, false);
        }
        
        if (isFormValid) {
            // Trigger success animation modal
            successModal.classList.add('active');
            document.body.classList.add('no-scroll');
            
            // Clear inputs
            contactForm.reset();
        }
    });
    
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });

    // Close success modal on overlay clicking
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });

});
