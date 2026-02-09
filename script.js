document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth Scrolling for anchor links (fallback if scroll-behavior not supported)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get button
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            // Simulate sending
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.style.background = 'var(--secondary-color)';

                // Reset form
                contactForm.reset();

                // Reset button after delay
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }

    // Header scroll background change
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // Tech Stack Interaction
    const techBtns = document.querySelectorAll('.tech-btn');
    const techDetails = document.querySelectorAll('.tech-detail');
    const techContainer = document.querySelector('.tech-details-container');

    if (techBtns.length > 0) {
        techBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and details
                techBtns.forEach(b => b.classList.remove('active'));
                techDetails.forEach(d => d.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Show container if hidden
                if (techContainer) {
                    techContainer.classList.add('active');
                }

                // Show corresponding detail
                const techId = btn.getAttribute('data-tech');
                const detailToShow = document.getElementById(techId);
                if (detailToShow) {
                    detailToShow.classList.add('active');
                }
            });
        });
    }
});
