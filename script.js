document.addEventListener('DOMContentLoaded', () => {
    // Intro Loader
    const loader = document.querySelector('.loader-overlay');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500); // 1.5s delay for loading animation
    }

    // Custom Cursor (Desktop Only)
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (cursor && follower && isDesktop) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });
        
        // Smooth follower
        function animateFollower() {
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';
            
            requestAnimationFrame(animateFollower);
        }
        animateFollower();
        
        // Hover effects on links/buttons
        const interactables = document.querySelectorAll('a, button, .card');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
            el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
        });
        
        // Cursor Click Animation
        document.addEventListener('mousedown', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(0.5)';
            follower.style.transform = 'translate(-50%, -50%) scale(1.2)';
            follower.style.backgroundColor = 'rgba(16, 185, 129, 0.3)';
        });
        document.addEventListener('mouseup', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.backgroundColor = '';
        });
    }

    // 3D Tilt Effect for Cards (Desktop Only)
    if (isDesktop) {
        const tiltCards = document.querySelectorAll('.tilt-card');
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
                const rotateY = ((x - centerX) / centerX) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Form Submission (Mock)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.style.opacity = '0.7';
            
            // Simulate API call
            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.style.backgroundColor = '#059669'; // Darker green
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(10, 10, 10, 0.8)';
                navbar.style.boxShadow = 'none';
            }
        }
    });

    /* --- New Advanced Features --- */

    // 1. Scroll Progress & Back to Top
    const scrollBar = document.getElementById('scrollBar');
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        if(scrollBar) scrollBar.style.width = scrolled + '%';
        
        if (scrollTop > 300) {
            backToTopBtn?.classList.remove('hidden');
        } else {
            backToTopBtn?.classList.add('hidden');
        }
    });
    
    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2. Dark/Light Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const isLightMode = localStorage.getItem('theme') === 'light';
    
    if (isLightMode) {
        document.body.classList.add('light-mode');
        if(themeToggle) themeToggle.innerText = '🌙';
    }
    
    themeToggle?.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeToggle.innerText = '🌙';
        } else {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerText = '🌓';
        }
    });

    // 3. Native Audio Toggle Logic
    const audioToggle = document.getElementById('audio-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;
    const isAudioMuted = localStorage.getItem('audioMuted') === 'true';
    
    if (bgMusic) {
        bgMusic.volume = 0.2; // Soft volume by default
        
        const playAudio = () => {
            if (isAudioMuted) return;
            bgMusic.play().then(() => {
                isPlaying = true;
                if (audioToggle) audioToggle.classList.add('playing');
            }).catch(e => {
                console.log('Autoplay prevented by browser:', e);
                // Wait for user interaction
                const startOnInteract = () => {
                    if (isAudioMuted || isPlaying) return;
                    bgMusic.play().then(() => {
                        isPlaying = true;
                        if (audioToggle) audioToggle.classList.add('playing');
                    }).catch(err => console.log('Play on interact failed:', err));
                    
                    document.removeEventListener('click', startOnInteract);
                    document.removeEventListener('keydown', startOnInteract);
                    document.removeEventListener('scroll', startOnInteract);
                };
                document.addEventListener('click', startOnInteract);
                document.addEventListener('keydown', startOnInteract);
                document.addEventListener('scroll', startOnInteract);
            });
        };

        // Try to autoplay on load
        playAudio();
    }
    
    audioToggle?.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering document click interactions
        if (bgMusic) {
            if (isPlaying) {
                bgMusic.pause();
                audioToggle.classList.remove('playing');
                isPlaying = false;
                localStorage.setItem('audioMuted', 'true');
            } else {
                bgMusic.play().then(() => {
                    audioToggle.classList.add('playing');
                    isPlaying = true;
                    localStorage.setItem('audioMuted', 'false');
                }).catch(err => console.log('Audio play failed:', err));
            }
        }
    });

    // 4. Scroll Reveal & Counters (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.counter');
    
    const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's a stats section, animate counters
                if (entry.target.classList.contains('stats-section')) {
                    counters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const speed = 200; // lower is slower
                        
                        const updateCount = () => {
                            const count = +counter.innerText;
                            const inc = target / speed;
                            if (count < target) {
                                counter.innerText = Math.ceil(count + inc);
                                setTimeout(updateCount, 10);
                            } else {
                                counter.innerText = target;
                            }
                        };
                        updateCount();
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    revealElements.forEach(el => revealOnScroll.observe(el));

    // 5. Magnetic Buttons (Desktop Only)
    if (isDesktop) {
        const magneticBtns = document.querySelectorAll('.magnetic-btn');
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = `translate(0px, 0px)`;
            });
        });
    }

    // 6. Image Slider Logic (Lightweight)
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const sliderTrack = document.querySelector('.slider-track');
    
    if (slides.length > 0 && sliderTrack) {
        let currentSlide = 0;
        const updateSlider = () => {
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            slides.forEach(s => s.classList.remove('active'));
            slides[currentSlide].classList.add('active');
        };
        
        nextBtn?.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlider();
        });
        prevBtn?.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateSlider();
        });
    }

    // 7. Page Transitions
    const transitionOverlay = document.querySelector('.page-transition');
    const navLinksArr = document.querySelectorAll('a.nav-link, .nav-links a');
    
    navLinksArr.forEach(link => {
        link.addEventListener('click', (e) => {
            // Ignore if opens in new tab or same page anchor
            if (link.target === '_blank' || link.getAttribute('href').startsWith('#')) return;
            
            e.preventDefault();
            const targetUrl = link.href;
            
            if (transitionOverlay) {
                transitionOverlay.classList.add('active');
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 500); // match CSS transition duration
            } else {
                window.location.href = targetUrl;
            }
        });
    });

    // 8. Accordion Logic
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other accordions
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const content = otherItem.querySelector('.accordion-content');
                if (content) content.style.maxHeight = null;
            });

            // Toggle current accordion
            if (!isActive) {
                item.classList.add('active');
                const content = item.querySelector('.accordion-content');
                if (content) content.style.maxHeight = content.scrollHeight + 30 + "px"; // +30 for padding
            }
        });
    });
});
