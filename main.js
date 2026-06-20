/**
 * Apexcify Technologys - Client Interface Scripts
 * Main JS file managing UI/UX interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Mobile Navigation & Sticky Header
       ========================================================================== */
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu on clicking links or outer body
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active classes
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Set active navigation tab indicator
            navLinks.forEach(nl => nl.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Simple scroll spy to highlight nav links as user scrolls
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-list a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-list a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });


    /* ==========================================================================
       2. Scroll Reveal Animations (Intersection Observer)
       ========================================================================== */
    // Add reveal class to elements dynamically to keep HTML cleaner
    const selectorsToReveal = [
        '.section-header', 
        '.service-card', 
        '.stat-card',
        '.portfolio-item', 
        '.contact-info-panel', 
        '.contact-form-box'
    ];

    selectorsToReveal.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal');
        });
    });

    const revealObserverOption = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once revealed, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOption);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });


    /* ==========================================================================
       3. Portfolio Category Filtering
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active filter button state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Show matching, hide non-matching
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });
        });
    });


    /* ==========================================================================
       4. Custom Image Lightbox (with Next/Previous Controls)
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxIndex = document.getElementById('lightbox-index');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let visibleGalleryItems = [];
    let currentGalleryIndex = 0;

    // Open Lightbox when clicking image containers
    const imgBoxes = document.querySelectorAll('.portfolio-img-box');
    imgBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            const parentItem = box.closest('.portfolio-item');
            
            // Build the array of CURRENTLY VISIBLE items based on active category filter
            visibleGalleryItems = Array.from(portfolioItems).filter(item => item.classList.contains('show'));
            
            // Find current clicked item's position
            currentGalleryIndex = visibleGalleryItems.indexOf(parentItem);
            
            openLightbox(visibleGalleryItems[currentGalleryIndex]);
        });
    });

    function openLightbox(item) {
        if (!item) return;
        
        // Disable body scroll
        document.body.style.overflow = 'hidden';
        
        // Extract metadata from portfolio item
        const img = item.querySelector('.portfolio-img');
        const title = item.querySelector('.portfolio-item-title').textContent;
        const desc = item.querySelector('.portfolio-item-desc').textContent;
        
        // Load into lightbox layout
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightboxIndex.textContent = `${currentGalleryIndex + 1} / ${visibleGalleryItems.length}`;
        
        // Show modal
        lightbox.classList.add('active');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300); // Clear image after transition finishes
    }

    function showNextImage() {
        if (visibleGalleryItems.length <= 1) return;
        currentGalleryIndex = (currentGalleryIndex + 1) % visibleGalleryItems.length;
        openLightbox(visibleGalleryItems[currentGalleryIndex]);
    }

    function showPrevImage() {
        if (visibleGalleryItems.length <= 1) return;
        currentGalleryIndex = (currentGalleryIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
        openLightbox(visibleGalleryItems[currentGalleryIndex]);
    }

    // Lightbox Event Listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close when clicking outside of the image/controls container
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard controls for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    });


    /* ==========================================================================
       5. Testimonials Slider (Carousel)
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const btnPrev = document.getElementById('slider-prev');
    const btnNext = document.getElementById('slider-next');

    let currentSlide = 0;
    let slideTimer;

    function goToSlide(index) {
        // Handle wrap-around bounds
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Toggle active classes on slides
        slides.forEach((slide, idx) => {
            if (idx === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Toggle active classes on dot pagination indicators
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        
        resetTimer();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // Buttons
    btnNext.addEventListener('click', nextSlide);
    btnPrev.addEventListener('click', prevSlide);

    // Dot pagination controls
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const slideIndex = parseInt(e.target.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });

    // Slideshow Auto-scroll configuration
    function startTimer() {
        slideTimer = setInterval(nextSlide, 6000);
    }

    function resetTimer() {
        clearInterval(slideTimer);
        startTimer();
    }

    // Start testimonials auto-play
    startTimer();


    /* ==========================================================================
       6. Contact Form Validation & Dynamic State
       ========================================================================== */
    const form = document.getElementById('contact-form');
    const formSubmitBtn = form.querySelector('.form-submit-btn');
    const feedbackMsg = document.getElementById('form-feedback');

    // Remove invalid style highlights dynamically as users type
    form.querySelectorAll('.form-input, .form-select').forEach(input => {
        input.addEventListener('input', () => {
            const parent = input.closest('.form-group');
            if (parent.classList.contains('invalid')) {
                parent.classList.remove('invalid');
            }
        });
        
        // Specifically for select dropdown change behavior
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', () => {
                const parent = input.closest('.form-group');
                if (parent.classList.contains('invalid')) {
                    parent.classList.remove('invalid');
                }
            });
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;

        // 1. Validate name input
        const nameInput = document.getElementById('user-name');
        if (!nameInput.value.trim()) {
            showInputError(nameInput);
            isFormValid = false;
        }

        // 2. Validate email input
        const emailInput = document.getElementById('user-email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            showInputError(emailInput);
            isFormValid = false;
        }

        // 3. Validate project selection
        const projectSelect = document.getElementById('project-type');
        if (!projectSelect.value) {
            showInputError(projectSelect);
            isFormValid = false;
        }

        // 4. Validate message body
        const messageTextarea = document.getElementById('project-msg');
        if (!messageTextarea.value.trim()) {
            showInputError(messageTextarea);
            isFormValid = false;
        }

        if (isFormValid) {
            submitFormData();
        }
    });

    function showInputError(inputElement) {
        const group = inputElement.closest('.form-group');
        group.classList.add('invalid');
    }

    function submitFormData() {
        // Transition button state to loading spinner
        formSubmitBtn.classList.add('loading');
        formSubmitBtn.setAttribute('disabled', 'true');
        
        // Disable form inputs during transmission
        form.querySelectorAll('.form-input, .form-select').forEach(input => {
            input.setAttribute('disabled', 'true');
        });

        // Simulate API engineering submission latency (2 seconds)
        setTimeout(() => {
            // Restore form action state
            formSubmitBtn.classList.remove('loading');
            formSubmitBtn.removeAttribute('disabled');
            
            form.querySelectorAll('.form-input, .form-select').forEach(input => {
                input.removeAttribute('disabled');
            });

            // Display success details
            feedbackMsg.textContent = "Thank you! Our engineering division has received your request. We will align and connect with you within 24 hours.";
            feedbackMsg.className = "form-feedback success";

            // Clean form inputs
            form.reset();
            
            // Clear feedback after 6 seconds
            setTimeout(() => {
                feedbackMsg.style.opacity = '0';
                setTimeout(() => {
                    feedbackMsg.textContent = '';
                    feedbackMsg.className = 'form-feedback';
                    feedbackMsg.style.opacity = '';
                }, 300);
            }, 6000);

        }, 2000);
    }

});
