/* ============================================
   GLOBAL AUTISM LEARNING SCHOOL - JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- PRELOADER ----
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.classList.add('loaded');
        }, 1500);
    });

    // ---- INITIALIZE AOS ----
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: window.innerWidth < 768 ? 'phone' : false
    });

    // ---- INITIALIZE EMAILJS ----
    // EmailJS is used to send inquiry form emails directly to dr.inclusivecare@outlook.com
    // To set up: 
    // 1. Create a free account at https://www.emailjs.com
    // 2. Add an email service (connect your Outlook/Gmail)
    // 3. Create an email template with variables: {{parentName}}, {{parentEmail}}, {{phone}}, {{childAge}}, {{message}}
    // 4. Replace the IDs below with your actual EmailJS credentials
    const EMAILJS_PUBLIC_KEY = 'aLnN8eBRTlCsdkVld';
    const EMAILJS_SERVICE_ID = 'service_uk3lott';
    const EMAILJS_TEMPLATE_ID = 'template_e5rlg5q';

    try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    } catch (e) {
        console.log('EmailJS not initialized - using mailto fallback');
    }

    // ---- NAVBAR ----
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    const handleScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button
        const backToTop = document.getElementById('backToTop');
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link
        updateActiveNavLink();
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // ---- HERO PARTICLES ----
    const particlesContainer = document.getElementById('heroParticles');
    const colors = ['#7CB9E8', '#C3B1E1', '#A8D5BA', '#F7D1BA', '#F2A7B3', '#87CEEB'];
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'hero-particle';
        const size = Math.random() * 12 + 6;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 10 + 8;
        const delay = Math.random() * 5;
        const left = Math.random() * 100;

        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;

        particlesContainer.appendChild(particle);

        // Remove and recreate particle after animation
        setTimeout(() => {
            particle.remove();
            createParticle();
        }, (duration + delay) * 1000);
    }

    // Create initial particles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createParticle(), i * 300);
    }

    // ---- COUNTER ANIMATION ----
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        
        const statsSection = document.querySelector('.hero-stats');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            countersAnimated = true;
            
            statNumbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    num.textContent = Math.round(current);
                }, 16);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters();

    // ---- EXPANDABLE FACILITY CARDS ----
    const facilityCards = document.querySelectorAll('.facility-card');
    
    facilityCards.forEach(card => {
        const expandBtn = card.querySelector('.facility-expand-btn');
        
        if (expandBtn) {
            expandBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                const isExpanded = card.classList.contains('expanded');
                
                // Close all other expanded cards
                facilityCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        otherCard.classList.remove('expanded');
                    }
                });
                
                // Toggle current card
                card.classList.toggle('expanded');
                
                // Scroll expanded card into view
                if (!isExpanded) {
                    setTimeout(() => {
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 300);
                }
            });
        }
        
        // Also allow clicking the card header area to expand
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking inside the detail section or the expand button
            if (e.target.closest('.facility-detail') || e.target.closest('.facility-expand-btn')) return;
            
            const expandBtn = card.querySelector('.facility-expand-btn');
            if (expandBtn) {
                expandBtn.click();
            }
        });
    });

    // ---- TESTIMONIALS SLIDER ----
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('testimonialDots');
    const cards = document.querySelectorAll('.testimonial-card');
    let currentSlide = 0;
    let autoplayTimer;

    // Create dots
    cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `testimonial-dot${i === 0 ? ' active' : ''}`;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update dots
        document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });

        resetAutoplay();
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % cards.length);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + cards.length) % cards.length);
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? nextSlide() : prevSlide();
        }
    }, { passive: true });

    // Autoplay
    function startAutoplay() {
        autoplayTimer = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
        clearInterval(autoplayTimer);
        startAutoplay();
    }

    startAutoplay();

    // ---- BACK TO TOP ----
    document.getElementById('backToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---- INQUIRY FORM (with EmailJS) ----
    const enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const formSuccess = document.getElementById('formSuccess');
            const formError = document.getElementById('formError');
            
            // Get form values
            const parentName = document.getElementById('parentName').value.trim();
            const parentEmail = document.getElementById('parentEmail').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const childAge = document.getElementById('childAge').value.trim();
            const message = document.getElementById('message').value.trim();

            // Hide previous messages
            formSuccess.classList.add('hidden');
            formError.classList.add('hidden');
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Prepare email data
            const templateParams = {
                parentName: parentName,
                parentEmail: parentEmail || 'Not provided',
                phone: phone,
                childAge: childAge || 'Not provided',
                message: message || 'No message provided',
                to_email: 'dr.inclusivecare@outlook.com'
            };

            // Check if EmailJS is properly configured
            if (EMAILJS_PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY' && typeof emailjs !== 'undefined') {
                // Send via EmailJS
                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                    .then(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Inquiry';
                        formSuccess.classList.remove('hidden');
                        enquiryForm.reset();
                        
                        setTimeout(() => {
                            formSuccess.classList.add('hidden');
                        }, 6000);
                    })
                    .catch((error) => {
                        console.error('EmailJS Error:', error);
                        // Fallback to mailto
                        sendViaMailto(parentName, parentEmail, phone, childAge, message);
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Inquiry';
                    });
            } else {
                // Fallback: Send via mailto (opens email client)
                sendViaMailto(parentName, parentEmail, phone, childAge, message);
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Inquiry';
                formSuccess.classList.remove('hidden');
                enquiryForm.reset();
                
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 6000);
            }
        });
    }

    // Mailto fallback function
    function sendViaMailto(name, email, phone, age, msg) {
        const subject = encodeURIComponent(`School Inquiry from ${name}`);
        const body = encodeURIComponent(
            `New Admission / General Inquiry\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
            `Parent's Name: ${name}\n` +
            `Email: ${email || 'Not provided'}\n` +
            `Phone: ${phone}\n` +
            `Child's Age: ${age || 'Not provided'}\n\n` +
            `Message:\n${msg || 'No message provided'}\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `Sent from Global Autism Learning School website`
        );
        
        window.open(`mailto:dr.inclusivecare@outlook.com?subject=${subject}&body=${body}`, '_self');
    }

    // ---- ADMISSION MODAL ----
    const admissionModal = document.getElementById('admissionModal');
    const modalClose = document.getElementById('modalClose');
    const admissionForm = document.getElementById('admissionForm');

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            admissionModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    }

    admissionModal.addEventListener('click', (e) => {
        if (e.target === admissionModal) {
            admissionModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });

    if (admissionForm) {
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            admissionModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
            showToast('Thank you! We will contact you shortly.');
            admissionForm.reset();
        });
    }

    // ---- FACILITY MODAL ----
    const facilityModal = document.getElementById('facilityModal');
    const facilityModalClose = document.getElementById('facilityModalClose');

    if (facilityModalClose) {
        facilityModalClose.addEventListener('click', () => {
            facilityModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    }

    if (facilityModal) {
        facilityModal.addEventListener('click', (e) => {
            if (e.target === facilityModal) {
                facilityModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }

    // ---- TOAST NOTIFICATION ----
    function showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(20px);
            background: #252A38;
            color: white;
            padding: 14px 28px;
            border-radius: 12px;
            font-family: 'Outfit', sans-serif;
            font-size: 15px;
            font-weight: 500;
            z-index: 10001;
            opacity: 0;
            transition: all 0.3s ease;
            box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ---- SMOOTH SCROLL FOR ALL ANCHOR LINKS ----
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const position = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: position, behavior: 'smooth' });
            }
        });
    });

    // ---- INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ----
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ---- FACILITY CARDS TILT EFFECT (only when not expanded) ----
    facilityCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (card.classList.contains('expanded')) return;
            
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('expanded')) {
                card.style.transform = '';
            }
        });
    });

    // ---- KEYBOARD ACCESSIBILITY ----
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            admissionModal.classList.remove('active');
            if (facilityModal) facilityModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Close expanded facility cards
            facilityCards.forEach(card => card.classList.remove('expanded'));
        }
    });

});
