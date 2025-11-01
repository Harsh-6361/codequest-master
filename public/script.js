document.addEventListener('DOMContentLoaded', function() {

    /* ==================== Loader ==================== */
    const loader = document.getElementById('loader');
    
    window.addEventListener('load', () => {
        // Wait for animation to play, then hide
        setTimeout(() => {
            loader.classList.add('loader-hidden');
        }, 500); // 500ms delay
    });


    /* ==================== Mobile Navigation (Hamburger Menu) ==================== */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav__link');

    // Show menu when toggle is clicked
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
        });
    }

    // Hide menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    /* ==================== Active Link Highlighting on Scroll ==================== */
    const sections = document.querySelectorAll('section[id]');

    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 58; // 58px is approx header height
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.querySelector('.nav__link[href*=' + sectionId + ']');
            
            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active-link');
                } else {
                    correspondingLink.classList.remove('active-link');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollActive);


    /* ==================== Reveal Elements on Scroll Animation ==================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==================== Contact Form Validation (REMOVED) ==================== */
    // Removed the JavaScript validation.
    // The form now submits directly to Web3Forms.
    // The 'required' attribute on the HTML inputs will provide basic browser validation.

});
