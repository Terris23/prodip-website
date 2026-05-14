document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. SPA ROUTER LOGIC ---
    const views = document.querySelectorAll('.view-page');
    const navLinks = document.querySelectorAll('.nav-links a');

    function navigate() {
        // Get hash from URL, default to #home
        let hash = window.location.hash || '#home';
        
        // Hide all views
        views.forEach(view => view.classList.remove('active'));
        
        // Remove active class from nav links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Show target view
        const targetView = document.querySelector(hash);
        if (targetView) {
            targetView.classList.add('active');
            window.scrollTo(0, 0);
        }

        // Highlight active nav link
        const activeLink = document.querySelector(`.nav-links a[href="${hash}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Close mobile menu if open
        document.getElementById('nav-links').classList.remove('active');
    }

    // Listen for hash changes (Navigation clicks)
    window.addEventListener('hashchange', navigate);
    // Run on initial load
    navigate();


    // --- 2. MOBILE MENU TOGGLE ---
    window.toggleMenu = function() {
        document.getElementById('nav-links').classList.toggle('active');
    }


    // --- 3. MODAL LOGIC ---
    window.toggleModal = function(id) {
        const modal = document.getElementById(id);
        if(modal.style.display === "flex") {
            modal.style.display = "none";
        } else {
            modal.style.display = "flex";
        }
    }

    // Close modal if clicked outside of content
    window.onclick = function(event) {
        const modal = document.getElementById('quote-modal');
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }


    // --- 4. BEFORE/AFTER SLIDER LOGIC ---
    const baSliderInput = document.getElementById('ba-slider-input');
    const baBeforeImage = document.getElementById('ba-before');
    
    if(baSliderInput && baBeforeImage) {
        baSliderInput.addEventListener('input', (e) => {
            const value = e.target.value;
            // Uses clip-path to reveal the "after" image cleanly
            baBeforeImage.style.clipPath = `polygon(0 0, ${value}% 0, ${value}% 100%, 0 100%)`;
        });
        // Initial set
        baBeforeImage.style.clipPath = `polygon(0 0, 50% 0, 50% 100%, 0 100%)`;
    }


    // --- 5. FAQ ACCORDION LOGIC ---
    const faqBtns = document.querySelectorAll('.faq-btn');
    faqBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            if (content.style.display === "block") {
                content.style.display = "none";
                icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
            } else {
                content.style.display = "block";
                icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
            }
        });
    });


    // --- 6. FORM SUBMISSION MOCK ---
    window.handleFormSubmit = function(e) {
        e.preventDefault();
        // Here you would connect to a backend (PHP, Node, Formspree, etc.)
        
        // Simulate Success UI
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "Sending...";
        
        setTimeout(() => {
            btn.innerText = originalText;
            e.target.reset(); // Clear form
            
            // Show status if on contact page
            const status = document.getElementById('form-status');
            if(status) {
                status.style.display = 'block';
                setTimeout(() => status.style.display = 'none', 5000);
            } else {
                // If in modal
                alert("Thank you! Your quote request has been received. We will call you shortly.");
                toggleModal('quote-modal');
            }
        }, 1500);
    }
});