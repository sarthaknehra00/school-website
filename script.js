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

    // ---- WHATSAPP NUMBER ----
    const WHATSAPP_NUMBER = '918796958310';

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

    // ---- INQUIRY FORM (sends to WhatsApp) ----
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
            
            // Build WhatsApp message
            const waMessage = buildWhatsAppMessage({
                parentName,
                parentEmail,
                phone,
                childAge,
                message,
                source: 'Admission / General Inquiry Form'
            });

            // Open WhatsApp
            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;
            window.open(waUrl, '_blank');

            // Reset form and show success
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Send via WhatsApp';
            formSuccess.classList.remove('hidden');
            enquiryForm.reset();
            
            setTimeout(() => {
                formSuccess.classList.add('hidden');
            }, 6000);
        });
    }

    // Build WhatsApp message from form data
    function buildWhatsAppMessage(data) {
        let msg = `📋 *New Inquiry — Global Autism Learning School*\n`;
        msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
        msg += `👤 *Parent's Name:* ${data.parentName}\n`;
        if (data.parentEmail) msg += `📧 *Email:* ${data.parentEmail}\n`;
        msg += `📞 *Phone:* ${data.phone}\n`;
        if (data.childAge) msg += `👶 *Child's Age:* ${data.childAge}\n`;
        if (data.message) msg += `\n💬 *Message:*\n${data.message}\n`;
        msg += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
        msg += `📌 *Source:* ${data.source}\n`;
        msg += `🌐 Sent from the school website`;
        return msg;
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

            // Get modal form values
            const inputs = admissionForm.querySelectorAll('input, textarea');
            const parentName = inputs[0]?.value?.trim() || '';
            const phone = inputs[1]?.value?.trim() || '';
            const childName = inputs[2]?.value?.trim() || '';
            const childAge = inputs[3]?.value?.trim() || '';
            const concerns = inputs[4]?.value?.trim() || '';

            // Build WhatsApp message
            let msg = `📋 *Admission Inquiry — Global Autism Learning School*\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
            msg += `👤 *Parent's Name:* ${parentName}\n`;
            msg += `📞 *Phone:* ${phone}\n`;
            if (childName) msg += `👶 *Child's Name:* ${childName}\n`;
            if (childAge) msg += `🎂 *Child's Age:* ${childAge}\n`;
            if (concerns) msg += `\n💬 *Concerns/Requirements:*\n${concerns}\n`;
            msg += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `📌 *Source:* Admission Modal\n`;
            msg += `🌐 Sent from the school website`;

            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
            window.open(waUrl, '_blank');

            admissionModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
            showToast('Opening WhatsApp — your inquiry is ready to send!');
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
