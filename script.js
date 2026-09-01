// Portfolio Interactive Logic - Carl Marcel Mapa

document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    function toggleMobileMenu() {
        const isOpen = navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
        if (navOverlay) navOverlay.classList.toggle('active');
        mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            navOverlay.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    }

    // Close mobile menu when clicking any nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                if (navOverlay) navOverlay.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // --- Dynamic Typing Role Effect in Hero ---
    const dynamicRole = document.getElementById('dynamicRole');
    if (dynamicRole) {
        const roles = [
            'UI/UX Designer',
            'Aspiring Fullstack Engineer',
            'AI & Machine Learning Enthusiast',
            'Digital Artist & Animator'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typeSpeed = 80;
        const deleteSpeed = 40;
        const delayBetweenRoles = 1800;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                dynamicRole.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                dynamicRole.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let timeout = isDeleting ? deleteSpeed : typeSpeed;

            if (!isDeleting && charIndex === currentRole.length) {
                timeout = delayBetweenRoles;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                timeout = 400;
            }

            setTimeout(typeEffect, timeout);
        }

        setTimeout(typeEffect, 600);
    }

    // --- Scroll Spy & Active Nav Links ---
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navItems.forEach(link => {
                    link.classList.remove('active-nav');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active-nav');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll);

    // --- Back to Top Button Visibility ---
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Project Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || (category && category.includes(filterValue))) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // --- Connect Modal Functionality ---
    const connectModal = document.getElementById('connectModal');
    const openModalBtns = document.querySelectorAll('.open-connect-modal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function openModal() {
        if (connectModal) {
            connectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (connectModal) {
            connectModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (connectModal) {
        connectModal.addEventListener('click', (e) => {
            if (e.target === connectModal) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && connectModal && connectModal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- Copy Email to Clipboard & Toast ---
    const copyEmailBtns = document.querySelectorAll('.copy-email-btn');
    const toast = document.getElementById('toast');

    function showToast(message) {
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    copyEmailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const email = btn.getAttribute('data-email') || 'carlmarcelmapa@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                showToast(`Copied ${email} to clipboard!`);
            }).catch(() => {
                showToast(`Email: ${email}`);
            });
        });
    });

    // --- Contact Form Submission Simulation ---
    const contactForm = document.getElementById('contactForm');
    const modalContactForm = document.getElementById('modalContactForm');

    function handleFormSubmit(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
                submitBtn.style.backgroundColor = '#22c55e';
                submitBtn.style.color = '#ffffff';

                showToast('Thank you! Your message has been sent successfully.');
                form.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    if (form.id === 'modalContactForm') {
                        closeModal();
                    }
                }, 2500);
            }, 1000);
        });
    }

    if (contactForm) handleFormSubmit(contactForm);
    if (modalContactForm) handleFormSubmit(modalContactForm);

    // --- Interactive Accordion Gallery Click / Tap Support ---
    const galleryImages = document.querySelectorAll('.Myimages');
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            const isCurrentlyExpanded = img.classList.contains('expanded');
            galleryImages.forEach(i => i.classList.remove('expanded'));
            if (!isCurrentlyExpanded) {
                img.classList.add('expanded');
            }
        });

        // Keyboard accessibility
        img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                img.click();
            }
        });
    });
});

