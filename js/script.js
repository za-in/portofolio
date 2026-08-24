document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Mobile Navigation
       ========================================================================== */
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

    if (hamburger && mobileMenu && mobileMenuClose) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });

        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       Sticky Navbar & Active State
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.style.padding = '0.8rem 0';
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '1.2rem 0';
            navbar.style.boxShadow = 'var(--shadow-sm)';
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       Gallery Filtering
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==========================================================================
       Lightbox Functionality
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    // Get visible gallery items for navigation
    const getVisibleGalleryItems = () => {
        return Array.from(document.querySelectorAll('.gallery-item')).filter(item => item.style.display !== 'none');
    };

    const openLightbox = (index, items) => {
        currentIndex = index;
        const imgElement = items[currentIndex].querySelector('img');
        
        // Handle images that might have failed to load and show placeholder
        if(imgElement.src.includes('unsplash') || imgElement.naturalWidth > 0) {
            lightboxImg.src = imgElement.src;
        } else {
            // Fallback if image path is broken and onerror hasn't triggered properly
             lightboxImg.src = 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop';
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    const nextImage = () => {
        const items = getVisibleGalleryItems();
        currentIndex = (currentIndex + 1) % items.length;
        openLightbox(currentIndex, items);
    };

    const prevImage = () => {
        const items = getVisibleGalleryItems();
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        openLightbox(currentIndex, items);
    };

    // Attach click events to gallery items
    galleryItems.forEach((item) => {
        item.addEventListener('click', function() {
            const items = getVisibleGalleryItems();
            const index = items.indexOf(this);
            openLightbox(index, items);
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
    if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });

    // Close on background click
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    /* ==========================================================================
       Toast Notifications
       ========================================================================== */
    const showToast = (message, type = 'success') => {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        
        toast.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Trigger reflow for animation
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 400); // Wait for transition to finish
        }, 3000);
    };

    /* ==========================================================================
       Copy to Clipboard
       ========================================================================== */
    const copyBtns = document.querySelectorAll('.btn-copy');
    
    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const textToCopy = btn.getAttribute('data-copy');
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast('Email address copied to clipboard.', 'success'); // Generic message, or could distinguish phone
            }).catch(err => {
                showToast('Something went wrong. Please try again.', 'error');
            });
        });
    });

    /* ==========================================================================
       Form Validation & Submission
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            const inputs = contactForm.querySelectorAll('input, textarea');
            
            inputs.forEach(input => {
                const formGroup = input.parentElement;
                
                // Reset error state
                formGroup.classList.remove('error');
                
                // Basic validation
                if (!input.value.trim()) {
                    formGroup.classList.add('error');
                    formGroup.querySelector('.error-msg').textContent = 'Please complete all required fields.';
                    isValid = false;
                } else if (input.type === 'email') {
                    // Email validation
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        formGroup.classList.add('error');
                        formGroup.querySelector('.error-msg').textContent = 'Please enter a valid email address.';
                        isValid = false;
                    }
                }
            });
            
            if (isValid) {
                // Submit form via FormSubmit AJAX
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                const formData = new FormData(contactForm);
                
                fetch("https://formsubmit.co/ajax/zavin1109@gmail.com", {
                    method: "POST",
                    headers: { 
                        'Accept': 'application/json'
                    },
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    showToast('Message sent successfully!', 'success');
                    contactForm.reset();
                })
                .catch(error => {
                    showToast('Something went wrong. Please try again.', 'error');
                })
                .finally(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
            } else {
                showToast('Please correct the errors in the form.', 'error');
            }
        });
    }
});
