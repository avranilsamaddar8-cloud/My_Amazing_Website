document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Custom Interactive Cursor --- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Only run custom cursor logic if it's a non-touch device
    if (window.matchMedia("(pointer: fine)").matches && cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Fast follow for dot
            cursorDot.style.transform = `translate(${posX}px, ${posY}px)`;

            // Smooth follow for outline using simple animation frame approach
            cursorOutline.animate({
                transform: `translate(${posX}px, ${posY}px)`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effects to interactive elements
        const interactiveEls = document.querySelectorAll('.interactive-el, a, button, input, textarea');
        interactiveEls.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('cursor-hover');
                cursorOutline.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('cursor-hover');
                cursorOutline.classList.remove('cursor-hover');
            });
        });
    } else {
        // Hide custom cursor on mobile/touch
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
    }


    /* --- 2. Theme Toggle --- */
    const themeBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    // Check previously saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            let currentTheme = htmlEl.getAttribute('data-theme');
            let newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlEl.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);

            // Update particles color based on theme
            if (window.pJSDom && window.pJSDom.length > 0) {
                updateParticlesTheme(newTheme);
            }
        });
    }

    /* --- 3. Dynamic Typewriter Effect --- */
    const typeText = document.getElementById('typewriter');
    const words = ["Digital Experiences.", "Interactive UIs.", "Scalable Backends.", "Creative Solutions."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typeText) return;

        const currentWord = words[wordIndex];

        if (isDeleting) {
            typeText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(typeEffect, typeSpeed);
    }

    // Start typing effect slightly delayed
    setTimeout(typeEffect, 1000);


    /* --- 4. Particles.js Init --- */
    function initParticles(theme) {
        const particleColor = theme === 'dark' ? "#0ea5e9" : "#0284c7";
        const linkColor = theme === 'dark' ? "#3b82f6" : "#2563eb";

        if (typeof particlesJS !== 'undefined') {
            particlesJS("particles-js", {
                "particles": {
                    "number": { "value": 50, "density": { "enable": true, "value_area": 800 } },
                    "color": { "value": particleColor },
                    "shape": { "type": "circle" },
                    "opacity": { "value": 0.5, "random": false },
                    "size": { "value": 3, "random": true },
                    "line_linked": { "enable": true, "distance": 150, "color": linkColor, "opacity": 0.2, "width": 1 },
                    "move": { "enable": true, "speed": 1.5, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
                },
                "interactivity": {
                    "detect_on": "window",
                    "events": {
                        "onhover": { "enable": true, "mode": "grab" },
                        "onclick": { "enable": true, "mode": "push" },
                        "resize": true
                    },
                    "modes": {
                        "grab": { "distance": 160, "line_linked": { "opacity": 0.8 } },
                        "push": { "particles_nb": 3 }
                    }
                },
                "retina_detect": true
            });
        }
    }

    function updateParticlesTheme(theme) {
        const particleColor = theme === 'dark' ? "#0ea5e9" : "#0284c7";
        const linkColor = theme === 'dark' ? "#3b82f6" : "#2563eb";

        try {
            let pJS = window.pJSDom[0].pJS;
            pJS.particles.color.value = particleColor;
            pJS.particles.line_linked.color = linkColor;
            pJS.fn.particlesRefresh();
        } catch (e) {
            console.log("Particles update failed:", e);
        }
    }

    // Init Particles if DOM exists
    if (document.getElementById('particles-js')) {
        // Wait minor delay to ensure scripts array load
        setTimeout(() => initParticles(savedTheme), 200);
    }


    /* --- 5. Scroll Animations & Navbar --- */
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (!navbar) return;
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.hidden').forEach(el => observer.observe(el));

    // Make hero visible instantly
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) heroContent.classList.add('show');
    }, 100);

    // Active Nav Link scroll spy
    const sections = document.querySelectorAll('section, header');
    const navLinksList = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinksList.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href') === `#${current}`) {
                li.classList.add('active');
            }
        });
    });


    /* --- 6. Ripple Effect --- */
    document.querySelectorAll('.ripple-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Calculate ripple position inside button
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);
            setTimeout(() => { ripple.remove(); }, 600);
        });
    });


    /* --- 7. Magnetic Hover Effect --- */
    document.querySelectorAll('.magnet-btn').forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const position = btn.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;

            // Move icon inside the button slightly towards mouse
            btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
        });

        btn.addEventListener('mouseleave', function () {
            btn.style.transform = `translate(0px, 0px)`;
            btn.style.transition = 'transform 0.5s ease';
        });

        btn.addEventListener('mouseenter', function () {
            btn.style.transition = 'none';
        });
    });


    /* --- 8. Form Submit Simulation --- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnIcon = submitBtn.querySelector('.btn-icon');

            // Add spin animation to original icon
            btnIcon.classList.remove('fa-paper-plane');
            btnIcon.classList.add('fa-spinner', 'fa-spin');
            btnText.textContent = 'Sending...';

            setTimeout(() => {
                submitBtn.classList.add('success');
                btnIcon.classList.remove('fa-spinner', 'fa-spin');
                btnIcon.classList.add('fa-check');
                btnText.textContent = 'Message Sent';

                contactForm.reset();

                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    btnIcon.classList.remove('fa-check');
                    btnIcon.classList.add('fa-paper-plane');
                    btnText.textContent = 'Send Message';
                }, 4000);
            }, 1500);
        });
    }
});
