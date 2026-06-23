// PharmaCare (Stackly) Core Application Script

document.addEventListener('DOMContentLoaded', () => {

    // 1. PRELOADER HANDLING
    const preloader = document.getElementById('preloader');
    const progress = document.querySelector('.loading-progress');

    // Simulate progress bar filling up quickly
    if (progress) {
        progress.style.width = '0%';
        setTimeout(() => {
            progress.style.width = '100%';
        }, 100);
    }

    // Once everything is fully loaded, fade out the preloader
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 600);
            }
        }, 1200); // Give the user a brief moment to experience the premium loading screen
    });

    // Fallback: in case window load takes too long, hide preloader after 5 seconds anyway
    setTimeout(() => {
        if (preloader && preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }
    }, 5000);


    // 2. MOBILE MENU & DRAWER TOGGLE
    const menuBtn = document.getElementById('menuBtn');
    const navbarMobile = document.getElementById('navbarMobile');
    const overlay = document.getElementById('overlay');
    const mobileLinks = document.querySelectorAll('.navbar-mobile a');

    function toggleMobileMenu() {
        const isActive = navbarMobile.classList.toggle('active');
        overlay.classList.toggle('active');
        
        if (isActive) {
            menuBtn.innerHTML = '✕';
            menuBtn.style.color = '#ff6b6b';
        } else {
            menuBtn.innerHTML = '☰';
            menuBtn.style.color = '#1be7d7';
        }
    }

    function closeMobileMenu() {
        navbarMobile.classList.remove('active');
        overlay.classList.remove('active');
        menuBtn.innerHTML = '☰';
        menuBtn.style.color = '#1be7d7';
    }

    if (menuBtn && navbarMobile && overlay) {
        menuBtn.addEventListener('click', toggleMobileMenu);
        overlay.addEventListener('click', closeMobileMenu);
        
        mobileLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Set active styling on clicked item
                mobileLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Close menu after click
                closeMobileMenu();
            });
        });
    }


    // 3. AUTOMATIC HERO IMAGE SLIDER
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;
    let sliderInterval;

    function showSlide(index) {
        if (slides.length === 0) return;

        // Reset all classes
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Handle loop bounds
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Make active
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function startSliderAutoplay() {
        clearInterval(sliderInterval);
        sliderInterval = setInterval(nextSlide, 5000); // Transitions every 5 seconds
    }

    // Connect dots clicks
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            startSliderAutoplay(); // Restart autoplay interval to prevent early transition
        });
    });

    // Start slideshow
    if (slides.length > 0) {
        showSlide(currentSlide);
        startSliderAutoplay();
    }


    // 4. STATS COUNT-UP ANIMATION ON SCROLL
    const counters = document.querySelectorAll('.counter-grid .counter');
    const counterSection = document.querySelector('.dna-counter-section');

    function runCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const countTo = target;
            let currentCount = 0;
            const duration = 2000; // Animation takes 2 seconds
            const steps = 50;
            const stepIncrement = Math.ceil(countTo / steps);
            const stepTime = duration / steps;

            const timer = setInterval(() => {
                currentCount += stepIncrement;
                if (currentCount >= countTo) {
                    counter.innerText = countTo;
                    clearInterval(timer);
                } else {
                    counter.innerText = currentCount;
                }
            }, stepTime);
        });
    }

    // Scroll Observer: Trigger counters only when they appear in viewport
    if (counterSection && counters.length > 0) {
        let countersFired = false;

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15 // Fire when 15% of section is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersFired) {
                    runCounters();
                    countersFired = true;
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, observerOptions);

        observer.observe(counterSection);
    }


    // 5. NEWSLETTER FORM HANDLER
    const newsletterForm = document.querySelector('.ultra-newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = newsletterForm.querySelectorAll('input');
            const name = inputs[0] ? inputs[0].value : 'Subscriber';
            
            // Premium Feedback Notification
            alert(`Thank you, ${name}!\n\nYour subscription to PharmaCare Medical Newsletter was successful. Check your inbox for our latest research briefings.`);
            
            // Clear fields
            newsletterForm.reset();
        });
    }


    // 6. DETECT SCROLL TO SHRINK HEADER
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) {
                header.style.padding = '0';
                header.style.boxShadow = '0 10px 40px rgba(10,38,32,0.8)';
            } else {
                header.style.boxShadow = '0 8px 32px rgba(24,194,181,0.15)';
            }
        }
    });

});
