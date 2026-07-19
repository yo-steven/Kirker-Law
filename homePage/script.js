// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // Navbar scroll effect
    const navbar = document.querySelector('.bliss-navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - navbar.offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.bliss-hamburger');
    const navLinks = document.querySelector('.bliss-nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Generate hero section particles
    function generateParticles() {
        const particlesContainer = document.getElementById('particles-container');
        if (!particlesContainer) return;

        const particleCount = 60;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('bliss-particle');

            // Random position
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;

            // Random size
            const size = Math.random() * 4 + 2;

            // Random opacity
            const opacity = Math.random() * 0.5 + 0.1;

            // Set styles
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.opacity = opacity;

            // Add animation with random duration
            const animDuration = Math.random() * 20 + 10;
            particle.style.animation = `float ${animDuration}s infinite ease-in-out`;

            // Append to container
            particlesContainer.appendChild(particle);
        }
    }

    // Create float animation for particles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
            }
            25% {
                transform: translateY(-30px) translateX(15px);
            }
            50% {
                transform: translateY(-15px) translateX(30px);
            }
            75% {
                transform: translateY(-25px) translateX(5px);
            }
        }
    `;
    document.head.appendChild(styleSheet);

    // Call the generate particles function
    generateParticles();

    // Element fade-in animation on scroll
    const fadeElements = document.querySelectorAll('.bliss-about-content, .bliss-about-image-container, .bliss-experience-content, .bliss-experience-gallery, .bliss-feature-card');

    const fadeInOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -100px 0px"
    };

    const fadeInObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, fadeInOptions);

    fadeElements.forEach(element => {
        element.classList.add('fade-element');
        fadeInObserver.observe(element);
    });

    // Additional styles for fade animation
    const fadeAnimStyle = document.createElement('style');
    fadeAnimStyle.textContent = `
        .fade-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 1s ease, transform 1s ease;
        }

        .fade-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(fadeAnimStyle);
});


document.addEventListener('DOMContentLoaded', function() {
    // 3D Tilt Effect for Feature Cards
    const featureCards = document.querySelectorAll('.bliss-sauna-plunge-feature-card');

    featureCards.forEach(card => {
        // Store tilt layer for 3D effect
        const tiltLayer = card.querySelector('.bliss-sauna-plunge-feature-tilt-layer');

        // Handle mouse movement for 3D tilt effect
        card.addEventListener('mousemove', function(e) {
            // Get card position
            const rect = card.getBoundingClientRect();
            // Calculate mouse position relative to card
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation based on mouse position
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            // Apply 3D rotation
            tiltLayer.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        // Reset on mouse leave
        card.addEventListener('mouseleave', function() {
            tiltLayer.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });

        // Add special hover effect for shadow
        const shadow = card.querySelector('.bliss-sauna-plunge-feature-shadow');

        card.addEventListener('mouseenter', function() {
            shadow.style.opacity = '1';
        });

        card.addEventListener('mouseleave', function() {
            shadow.style.opacity = '0';
        });
    });

    // Mouse following effect
    const mouseInteraction = document.querySelector('.bliss-sauna-plunge-mouse-interaction');
    const sauna_plunge_section = document.querySelector('.bliss-sauna-plunge-section');

    if (mouseInteraction && sauna_plunge_section) {
        sauna_plunge_section.addEventListener('mousemove', function(e) {
            // Show the mouse interaction element
            mouseInteraction.style.opacity = '1';

            // Update position to follow mouse
            mouseInteraction.style.left = `${e.pageX - sauna_plunge_section.offsetLeft}px`;
            mouseInteraction.style.top = `${e.pageY - sauna_plunge_section.offsetTop}px`;
        });

        sauna_plunge_section.addEventListener('mouseleave', function() {
            // Hide the mouse interaction element
            mouseInteraction.style.opacity = '0';
        });
    }

    // Ripple effect on feature card click
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const ripple = card.querySelector('.bliss-sauna-plunge-feature-ripple');

            // Remove any existing animation
            ripple.innerHTML = '';

            // Create new ripple effect
            const rippleElement = document.createElement('div');
            rippleElement.style.position = 'absolute';
            rippleElement.style.width = '100%';
            rippleElement.style.height = '100%';
            rippleElement.style.top = '0';
            rippleElement.style.left = '0';
            rippleElement.style.borderRadius = '20px';
            rippleElement.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.2) 0%, rgba(255, 215, 0, 0) 70%)';
            rippleElement.style.transform = 'scale(0)';
            rippleElement.style.animation = 'bliss_feature_ripple_sauna 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards';

            ripple.appendChild(rippleElement);

            // Remove the ripple element after animation completes
            setTimeout(() => {
                rippleElement.remove();
            }, 800);
        });
    });

    // Feature badge animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const badges = entry.target.querySelectorAll('.bliss-sauna-plunge-feature-badge');
                badges.forEach(badge => {
                    setTimeout(() => {
                        badge.style.transform = 'rotate(5deg) scale(1)';
                        badge.style.opacity = '1';
                    }, 300);
                });
            }
        });
    }, { threshold: 0.2 });

    // Observe all feature cards for scroll animation
    featureCards.forEach(card => {
        observer.observe(card);
    });

    // Animate decorative elements
    const decorativeElements = document.querySelectorAll('.bliss-sauna-plunge-decorative-steam, .bliss-sauna-plunge-decorative-ice');

    // Random movement for decorative elements
    function animateDecorativeElements() {
        decorativeElements.forEach(element => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;

            element.style.transform = `translate(${randomX}px, ${randomY}px)`;

            setTimeout(() => {
                element.style.transform = 'translate(0, 0)';
            }, 5000);
        });

        // Repeat animation
        setTimeout(animateDecorativeElements, 10000);
    }

    // Start animation
    animateDecorativeElements();

    // Learn more button effect
    const learnMoreBtn = document.querySelector('.bliss-sauna-plunge-learn-more');

    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('mouseenter', function() {
            this.querySelector('.bliss-sauna-plunge-learn-more-icon').style.transform = 'translateX(5px)';
        });

        learnMoreBtn.addEventListener('mouseleave', function() {
            this.querySelector('.bliss-sauna-plunge-learn-more-icon').style.transform = 'translateX(0)';
        });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    // Interactive card tilt effect
    const packageCards = document.querySelectorAll('.bliss-package-card');

    // Animate heat indicator bars on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const heatIndicator = entry.target.querySelector('.bliss-package-heat-indicator');
                if (heatIndicator) {
                    heatIndicator.style.transform = 'scaleX(0.3)';

                    // Sequence the animation
                    setTimeout(() => {
                        heatIndicator.style.transform = 'scaleX(1)';
                    }, 300);
                }

                // Animate the heat capacity dots
                const heatDots = entry.target.querySelectorAll('.bliss-package-heat-dot.active');
                heatDots.forEach((dot, index) => {
                    setTimeout(() => {
                        dot.style.transform = 'scale(1.3)';

                        setTimeout(() => {
                            dot.style.transform = 'scale(1)';
                        }, 400);
                    }, 300 + (index * 150));
                });
            }
        });
    }, { threshold: 0.2 });

    // Observe all package cards for scroll animation
    packageCards.forEach(card => {
        observer.observe(card);
    });

    // Simulate a sauna heat shimmer effect in background
    const packagesSection = document.querySelector('.bliss-packages-section');
    const heatWave = document.querySelector('.bliss-packages-heat-wave');

    if (packagesSection && heatWave) {
        function animateHeatWave() {
            const randomRotate = (Math.random() - 0.5) * 5;
            const randomScale = 1 + (Math.random() * 0.1);

            heatWave.style.transform = `skewX(-15deg) rotate(${randomRotate}deg) scale(${randomScale})`;

            setTimeout(() => {
                heatWave.style.transform = 'skewX(-15deg)';
            }, 1500);

            // Repeat the animation
            setTimeout(animateHeatWave, 3000);
        }

        // Start the heat wave animation
        animateHeatWave();
    }

    // Add interactive floating gold particles that follow cursor
    const packagesContainer = document.querySelector('.bliss-packages-container');

    if (packagesContainer) {
        packagesContainer.addEventListener('mousemove', function(e) {
            // Create a floating particle
            if (Math.random() < 0.1) { // Limit particle creation
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.backgroundColor = '#ffd700';
                particle.style.borderRadius = '50%';
                particle.style.opacity = '0.6';
                particle.style.left = `${e.pageX - packagesContainer.offsetLeft}px`;
                particle.style.top = `${e.pageY - packagesContainer.offsetTop}px`;
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1';
                particle.style.transition = 'all 1.5s ease-out';

                packagesContainer.appendChild(particle);

                // Animate the particle
                setTimeout(() => {
                    const randomX = (Math.random() - 0.5) * 100;
                    const randomY = (Math.random() - 0.5) * 100;

                    particle.style.transform = `translate(${randomX}px, ${-100 - randomY}px)`;
                    particle.style.opacity = '0';
                }, 10);

                // Remove the particle after animation
                setTimeout(() => {
                    packagesContainer.removeChild(particle);
                }, 1500);
            }
        });
    }

    // Create interactive feature highlight on hover
    const packageFeatures = document.querySelectorAll('.bliss-package-feature');

    packageFeatures.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            // Add a subtle highlight effect
            this.style.backgroundColor = 'rgba(255, 215, 0, 0.05)';
            this.style.borderRadius = '5px';

            // Emphasize the icon
            const icon = this.querySelector('.bliss-package-feature-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.3)';
            }
        });

        feature.addEventListener('mouseleave', function() {
            // Remove the highlight effect
            this.style.backgroundColor = 'transparent';

            // Return icon to normal
            const icon = this.querySelector('.bliss-package-feature-icon i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
});


// JavaScript for Premium Wellness Add-ons Section

document.addEventListener('DOMContentLoaded', function() {
    // Animate the radial progress circles on scroll
    const addonCards = document.querySelectorAll('.bliss-addon-card');

    // Use Intersection Observer to detect when cards come into view
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find the progress circles in this card
                const progressCircle = entry.target.querySelector('.bliss-addon-progress-circle');
                if (progressCircle) {
                    // Add the animation class based on type
                    if (progressCircle.classList.contains('bliss-cold-progress')) {
                        animateProgress(progressCircle, 280);
                    } else if (progressCircle.classList.contains('bliss-aroma-progress')) {
                        animateProgress(progressCircle, 230);
                    } else if (progressCircle.classList.contains('bliss-extend-progress')) {
                        animateProgress(progressCircle, 200);
                    }
                }

                // Unobserve after animation
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    // Animation function for progress circles
    function animateProgress(element, targetDegrees) {
        // Start from 0
        let currentDegree = 0;

        // Animate in steps
        const interval = setInterval(() => {
            currentDegree += 5;

            // Update the background gradient
            element.style.background = `conic-gradient(currentColor ${currentDegree}deg, rgba(currentColor, 0.2) 0%)`;

            // Stop when target is reached
            if (currentDegree >= targetDegrees) {
                clearInterval(interval);
            }
        }, 10);
    }

    // Observe all addon cards
    addonCards.forEach(card => {
        progressObserver.observe(card);
    });

    // Interactive effect for addon cards
    addonCards.forEach(card => {
        // Create a subtle 3D tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            // Get card dimensions and mouse position
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate the tilt effect based on mouse position
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Limit the tilt angle
            const tiltX = ((y - centerY) / centerY) * 5;
            const tiltY = ((centerX - x) / centerX) * 5;

            // Apply the transformation
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-15px)`;

            // Create a dynamic highlight based on mouse position
            const highlight = card.querySelector('.bliss-addon-radial-overlay');
            if (highlight) {
                highlight.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 60%)`;
            }

            // Move the 3D element based on mouse position
            const element3D = card.querySelector('.bliss-addon-3d-element');
            if (element3D) {
                const moveX = (x - centerX) / 20;
                const moveY = (y - centerY) / 20;
                element3D.style.transform = `rotate(15deg) translate(${moveX}px, ${moveY}px)`;
            }
        });

        // Reset when mouse leaves
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(-15px)';

            // Reset the highlight
            const highlight = card.querySelector('.bliss-addon-radial-overlay');
            if (highlight) {
                highlight.style.background = 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 60%)';
            }

            // Reset the 3D element
            const element3D = card.querySelector('.bliss-addon-3d-element');
            if (element3D) {
                element3D.style.transform = 'rotate(15deg) translate(-5px, -5px)';
            }
        });

        // Handle click effect
        card.addEventListener('mousedown', function() {
            card.style.transform = 'translateY(-10px) scale(0.98)';
        });

        card.addEventListener('mouseup', function() {
            card.style.transform = 'translateY(-15px) scale(1)';
        });

        // Benefit tags animation
        const benefitTags = card.querySelectorAll('.bliss-addon-benefit-tag');

        benefitTags.forEach((tag, index) => {
            // Add staggered animation on hover
            card.addEventListener('mouseenter', function() {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.05)';
                    tag.style.backgroundColor = 'rgba(212, 175, 55, 0.2)';
                    tag.style.color = '#6a3805';
                }, 100 * index);
            });

            card.addEventListener('mouseleave', function() {
                setTimeout(() => {
                    tag.style.transform = 'scale(1)';
                    tag.style.backgroundColor = 'rgba(76, 96, 133, 0.1)';
                    tag.style.color = '#4c6085';
                }, 100 * index);
            });
        });
    });

    // Create floating particles on section hover
    const addonsSection = document.querySelector('.bliss-addons-section');

    if (addonsSection) {
        addonsSection.addEventListener('mousemove', function(e) {
            // Limit particle creation frequency
            if (Math.random() < 0.03) {
                createFloatingParticle(e.pageX, e.pageY);
            }
        });
    }

    function createFloatingParticle(x, y) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.backgroundColor = getRandomColor();
        particle.style.borderRadius = '50%';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.opacity = '0.6';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particle.style.transition = 'transform 3s ease-out, opacity 3s ease-out';

        // Add to document
        document.body.appendChild(particle);

        // Start animation in next frame
        requestAnimationFrame(() => {
            const randomX = (Math.random() - 0.5) * 100;
            const randomY = -100 - (Math.random() * 50);

            particle.style.transform = `translate(${randomX}px, ${randomY}px)`;
            particle.style.opacity = '0';
        });

        // Remove particle after animation
        setTimeout(() => {
            document.body.removeChild(particle);
        }, 3000);
    }

    function getRandomColor() {
        // Return color based on random selection
        const colors = ['#73b9e5', '#e57373', '#66bb6a', '#ffd700'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Animate the section header on scroll
    const addonsHeader = document.querySelector('.bliss-addons-header');

    if (addonsHeader) {
        const headerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const titlePart = entry.target.querySelector('.bliss-addons-title-part');
                    if (titlePart) {
                        titlePart.style.animation = 'bliss_addon_highlight 1.5s forwards';
                    }

                    // Create keyframe animation dynamically
                    const style = document.createElement('style');
                    style.textContent = `
                        @keyframes bliss_addon_highlight {
                            0% {
                                color: #161b40;
                            }
                            30% {
                                color: #6a3805;
                            }
                            100% {
                                color: #161b40;
                            }
                        }
                    `;
                    document.head.appendChild(style);

                    headerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        headerObserver.observe(addonsHeader);
    }
});




document.addEventListener('DOMContentLoaded', function() {
    // Progressive tier animation on scroll
    const savingsTiers = document.querySelectorAll('.bliss-savings-tier');
    const savingsSection = document.querySelector('.bliss-savings-section');

    // Use Intersection Observer to detect when tiers come into view
    const tiersObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            // Animate each tier with a staggered delay
            savingsTiers.forEach((tier, index) => {
                setTimeout(() => {
                    tier.style.opacity = '1';
                    tier.style.transform = tier.classList.contains('bliss-tier-1') ? 'translateY(20px)' : 
                                         tier.classList.contains('bliss-tier-2') ? 'translateY(10px)' :
                                         tier.classList.contains('bliss-tier-3') ? 'translateY(0)' :
                                         'translateY(-10px)';
                }, 200 * index);
            });

            // Unobserve after animation
            tiersObserver.unobserve(savingsSection);
        }
    }, { threshold: 0.3 });

    // Set initial state for animation
    savingsTiers.forEach(tier => {
        tier.style.opacity = '0';
        tier.style.transform = 'translateY(50px)';
        tier.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Start observing
    if (savingsSection) {
        tiersObserver.observe(savingsSection);
    }

    // Interactive hover effects for tiers
    savingsTiers.forEach((tier, index) => {
        // Add mouse move effect
        tier.addEventListener('mousemove', function(e) {
            // Get tier dimensions
            const rect = tier.getBoundingClientRect();

            // Calculate mouse position relative to tier
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate percentage position
            const xPercent = x / rect.width;
            const yPercent = y / rect.height;

            // Subtle rotation effect
            const rotateY = (xPercent - 0.5) * 5; // -2.5 to 2.5 degrees
            const rotateX = (yPercent - 0.5) * -5; // -2.5 to 2.5 degrees

            // Apply transformation while preserving existing transform
            let transform = '';

            if (tier.classList.contains('bliss-tier-1')) {
                transform = `translateY(20px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            } else if (tier.classList.contains('bliss-tier-2')) {
                transform = `translateY(10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            } else if (tier.classList.contains('bliss-tier-3')) {
                transform = `translateY(0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            } else {
                transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }

            tier.style.transform = transform;

            // Light effect follows cursor
            const corners = tier.querySelectorAll('.bliss-tier-corner');
            corners.forEach(corner => {
                // Calculate distance from corner to mouse
                let cornerRect = corner.getBoundingClientRect();
                let cornerX = (cornerRect.left + cornerRect.right) / 2 - rect.left;
                let cornerY = (cornerRect.top + cornerRect.bottom) / 2 - rect.top;
                
                let distance = Math.sqrt(Math.pow(x - cornerX, 2) + Math.pow(y - cornerY, 2));
                let maxDistance = Math.sqrt(Math.pow(rect.width, 2) + Math.pow(rect.height, 2));
                let brightness = 1 - (distance / maxDistance);
    
                // Brighten corners closer to mouse
                corner.style.borderColor = `rgba(0, 0, 0, ${0.3 + (brightness * 0.5)})`;
            });
        });
    
        // Reset on mouse leave
        tier.addEventListener('mouseleave', function() {
            // Reset to original position
            if (tier.classList.contains('bliss-tier-1')) {
                tier.style.transform = 'translateY(20px)';
            } else if (tier.classList.contains('bliss-tier-2')) {
                tier.style.transform = 'translateY(10px)';
            } else if (tier.classList.contains('bliss-tier-3')) {
                tier.style.transform = 'translateY(0)';
            } else {
                tier.style.transform = 'translateY(-10px)';
            }
    
            // Reset corners
            const corners = tier.querySelectorAll('.bliss-tier-corner');
            corners.forEach(corner => {
                corner.style.borderColor = 'rgba(255, 215, 0, 0.3)';
            });
        });

        tier.counterInterval = null;
    
        // Animate percentage on hover
        const percentage = tier.querySelector('.bliss-tier-percentage');
    
        if (percentage) {
            tier.addEventListener('mouseenter', function() {
                // Store the original value if not already stored
                if (!tier.originalValue) {
                    tier.originalValue = parseInt(percentage.textContent);
                }

                // Clear any existing animation
                if (tier.counterInterval) {
                    clearInterval(tier.counterInterval);
                }

                // Reset to 0 to start animation
                let currentValue = 0;
                percentage.textContent = currentValue;

                const targetValue = tier.originalValue;
                const duration = 1000; // ms
                const interval = 50; // ms
                const steps = duration / interval;
                const increment = targetValue / steps;

                // Start new animation and store the interval reference
                tier.counterInterval = setInterval(() => {
                    currentValue += increment;

                    if (currentValue >= targetValue) {
                        currentValue = targetValue;
                        clearInterval(tier.counterInterval);
                        tier.counterInterval = null;
                    }

                    percentage.textContent = Math.floor(currentValue);
                }, interval);
            });

            // Clear animation and reset to original value on mouseleave
            tier.addEventListener('mouseleave', function() {
                if (tier.counterInterval) {
                    clearInterval(tier.counterInterval);
                    tier.counterInterval = null;
                }

                // Reset to original value immediately
                if (tier.originalValue) {
                    percentage.textContent = tier.originalValue;
                }
            });
        }
    
        // Animate progress dots on hover
        const progressDots = tier.querySelectorAll('.bliss-tier-progress-point');
    
        tier.addEventListener('mouseenter', function() {
            progressDots.forEach((dot, dotIndex) => {
                setTimeout(() => {
                    if (dot.classList.contains('bliss-tier-progress-active')) {
                        dot.style.transform = 'scale(1.3)';
                        dot.style.backgroundColor = '#ffd700';
                    }
                }, 100 * dotIndex);
            });
        });
    
        tier.addEventListener('mouseleave', function() {
            progressDots.forEach(dot => {
                if (dot.classList.contains('bliss-tier-progress-active')) {
                    dot.style.transform = 'scale(1)';
                }
            });
        });
    });
    
    // Animate CTA button
    const ctaButton = document.querySelector('.bliss-savings-cta');
    
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.4)';
    
            // Start pulsing animation
            this.classList.add('pulsing');
        });
    
        ctaButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(212, 175, 55, 0.3)';
    
            // Stop pulsing animation
            this.classList.remove('pulsing');
        });
    }
    
    // Animate floating dollar signs
    function animateDollarSigns() {
        const dollarSigns = document.querySelectorAll('.bliss-dollar-decoration');
    
        dollarSigns.forEach((dollar, index) => {
            // Random rotation
            const randomRotate = (Math.random() - 0.5) * 10;
    
            // Apply additional random movement
            dollar.style.transform = dollar.style.transform.includes('rotate') ? 
                                    dollar.style.transform.replace(/rotate\([^)]+\)/, `rotate(${randomRotate}deg)`) :
                                    `${dollar.style.transform} rotate(${randomRotate}deg)`;
        });
    
        // Continue animation
        setTimeout(animateDollarSigns, 5000);
    }
    
    // Start dollar sign animation
    animateDollarSigns();
    
    // Shimmer effect on scroll
    const shimmerElements = document.querySelectorAll('.bliss-tier-shimmer');
    
    const shimmerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.left = '100%';
    
                    // Reset animation after completion
                    setTimeout(() => {
                        entry.target.style.transition = 'none';
                        entry.target.style.left = '-100%';
    
                        // Force reflow
                        entry.target.offsetHeight;
    
                        // Restore transition
                        entry.target.style.transition = 'left 0.5s ease';
                    }, 500);
                }, Math.random() * 1000); // Random delay for each card
            }
        });
    }, { threshold: 0.5 });
    
    // Observe shimmer elements
    shimmerElements.forEach(element => {
        shimmerObserver.observe(element);
    });
});


// JavaScript for Bliss Benefits Section

document.addEventListener('DOMContentLoaded', function() {
    // Interactive image highlight effect
    const benefitsImage = document.querySelector('.bliss-benefits-image');
    const highlightEffect = document.querySelector('.bliss-benefits-highlight');

    if (benefitsImage && highlightEffect) {
        // Track mouse movement over the image
        benefitsImage.addEventListener('mousemove', function(e) {
            // Get image dimensions and position
            const rect = benefitsImage.getBoundingClientRect();

            // Calculate mouse position relative to image
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Position the highlight effect
            highlightEffect.style.left = `${x}px`;
            highlightEffect.style.top = `${y}px`;

            // Show and size the highlight
            highlightEffect.style.width = '150px';
            highlightEffect.style.height = '150px';
            highlightEffect.style.opacity = '1';
        });

        // Remove highlight when mouse leaves
        benefitsImage.addEventListener('mouseleave', function() {
            highlightEffect.style.width = '0';
            highlightEffect.style.height = '0';
            highlightEffect.style.opacity = '0';
        });
    }

    // Animate the 3D grid on scroll
    const grid3d = document.querySelector('.bliss-benefits-3d-grid');
    const plane3d = document.querySelector('.bliss-benefits-3d-plane');

    if (grid3d && plane3d) {
        window.addEventListener('scroll', function() {
            // Calculate scroll position
            const scrollTop = window.pageYOffset;
            const sectionTop = document.querySelector('.bliss-benefits-section').offsetTop;
            const relativeScroll = scrollTop - sectionTop;

            // Only apply effect when section is visible
            if (relativeScroll > -500 && relativeScroll < 1000) {
                // Parallax effect - move grid and plane at different speeds
                grid3d.style.transform = `rotateX(45deg) rotateZ(-10deg) translateZ(${-70 - (relativeScroll * 0.2)}px)`;
                plane3d.style.transform = `rotateX(45deg) rotateZ(-10deg) translateZ(${-20 - (relativeScroll * 0.1)}px)`;
            }
        });
    }

    // Animate benefit cards on scroll
    const benefitCards = document.querySelectorAll('.bliss-benefit-card');

    // Use Intersection Observer to detect when cards enter viewport
    const cardsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class
                entry.target.classList.add('bliss-card-visible');

                // Unobserve after animation
                cardsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    // Create animation styles
    const styleAnimation = document.createElement('style');
    styleAnimation.textContent = `
        .bliss-benefit-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .bliss-benefit-offset-up {
            transform: translateY(0);
        }

        .bliss-benefit-offset-down {
            transform: translateY(50px);
        }

        .bliss-card-visible {
            opacity: 1;
            transform: translateY(0) !important;
        }

        .bliss-card-visible.bliss-benefit-offset-up {
            transform: translateY(-20px) !important;
        }

        .bliss-card-visible.bliss-benefit-offset-down {
            transform: translateY(20px) !important;
        }

        .bliss-benefit-card:hover {
            transform: translateY(-10px) !important;
        }

        .bliss-benefit-offset-up:hover {
            transform: translateY(-30px) !important;
        }

        .bliss-benefit-offset-down:hover {
            transform: translateY(10px) !important;
        }
    `;
    document.head.appendChild(styleAnimation);

    // Start observing each card
    benefitCards.forEach(card => {
        cardsObserver.observe(card);
    });

    // Subtle rotation effect for benefit cards
    benefitCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            // Get card dimensions
            const rect = card.getBoundingClientRect();

            // Calculate mouse position relative to card
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate percentage position
            const xPercent = (x / rect.width) - 0.5;
            const yPercent = (y / rect.height) - 0.5;

            // Limit rotation angle
            const rotateY = xPercent * 5; // -2.5 to 2.5 degrees
            const rotateX = yPercent * -5; // -2.5 to 2.5 degrees

            // Apply subtle rotation while preserving existing transform
            const transform = getComputedStyle(card).transform;

            if (transform === 'none') {
                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            } else {
                // Extract current translateY value if it exists
                let translateY = 0;
                if (transform.includes('translateY')) {
                    translateY = parseFloat(transform.split('translateY(')[1]);
                }

                card.style.transform = `translateY(${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        // Reset rotation on mouse leave
        card.addEventListener('mouseleave', function() {
            // Reset to original transform
            if (card.classList.contains('bliss-benefit-offset-up')) {
                card.style.transform = 'translateY(-20px)';
            } else if (card.classList.contains('bliss-benefit-offset-down')) {
                card.style.transform = 'translateY(20px)';
            } else {
                card.style.transform = 'translateY(0)';
            }

            // If card has been animated with intersection observer
            if (card.classList.contains('bliss-card-visible')) {
                if (card.classList.contains('bliss-benefit-offset-up')) {
                    card.style.transform = 'translateY(-20px)';
                } else if (card.classList.contains('bliss-benefit-offset-down')) {
                    card.style.transform = 'translateY(20px)';
                } else {
                    card.style.transform = 'translateY(0)';
                }
            }
        });
    });

    // Create a subtle pulsing effect for benefit icons
    benefitCards.forEach(card => {
        const icon = card.querySelector('.bliss-benefit-icon');

        if (icon) {
            // Create pulsing animation
            const pulse = () => {
                icon.animate([
                    { transform: 'scale(1)' },
                    { transform: 'scale(1.1)' },
                    { transform: 'scale(1)' }
                ], {
                    duration: 2000,
                    iterations: 1
                });

                // Schedule next pulse
                setTimeout(pulse, 4000);
            };

            // Start pulsing with random delay
            setTimeout(pulse, Math.random() * 2000 + 1000);
        }
    });
});



// JavaScript for Bliss Serenity Gallery Section

document.addEventListener('DOMContentLoaded', function() {
    // Gallery fullscreen functionality
    const galleryItems = document.querySelectorAll('.bliss-gallery-item');
    const fullscreenGallery = document.querySelector('.bliss-gallery-fullscreen');
    const fullscreenImage = document.querySelector('.bliss-fullscreen-image');
    const closeButton = document.querySelector('.bliss-fullscreen-close');
    const prevButton = document.querySelector('.bliss-gallery-prev');
    const nextButton = document.querySelector('.bliss-gallery-next');
    const loadingSpinner = document.querySelector('.bliss-gallery-loading');

    let currentIndex = 0;
    const galleryImages = Array.from(galleryItems).map(item => {
        return item.querySelector('.bliss-gallery-image').src;
    });

    // Open fullscreen gallery
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentIndex = index;
            openFullscreen(galleryImages[currentIndex]);
        });
    });

    // Close fullscreen gallery
    if (closeButton) {
        closeButton.addEventListener('click', closeFullscreen);
    }

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && fullscreenGallery.classList.contains('active')) {
            closeFullscreen();
        }

        // Navigate with arrow keys
        if (fullscreenGallery.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            }
        }
    });

    if (prevButton) {
        prevButton.addEventListener('click', showPrevImage);
    }

    if (nextButton) {
        nextButton.addEventListener('click', showNextImage);
    }

    // Function to open fullscreen gallery
    function openFullscreen(imageSrc) {
        if (!fullscreenGallery || !fullscreenImage) return;

        // Show loading spinner
        if (loadingSpinner) {
            loadingSpinner.style.opacity = '1';
        }

        // Set image source
        fullscreenImage.src = imageSrc;

        // Show fullscreen gallery
        fullscreenGallery.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling

        // Hide spinner when image loads
        fullscreenImage.onload = function() {
            if (loadingSpinner) {
                loadingSpinner.style.opacity = '0';
            }
        };
    }

    // Function to close fullscreen gallery
    function closeFullscreen() {
        if (!fullscreenGallery) return;

        fullscreenGallery.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Function to show previous image
    function showPrevImage() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        openFullscreen(galleryImages[currentIndex]);
    }

    // Function to show next image
    function showNextImage() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        openFullscreen(galleryImages[currentIndex]);
    }

    // Interactive corner animations
    galleryItems.forEach(item => {
        const corners = item.querySelectorAll('.bliss-gallery-corner');

        // Add subtle rotation on hover
        item.addEventListener('mousemove', function(e) {
            // Get item dimensions
            const rect = item.getBoundingClientRect();

            // Calculate mouse position relative to item
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate distance from each corner to mouse
            corners.forEach(corner => {
                let cornerX, cornerY;

                if (corner.classList.contains('bliss-gallery-corner-tl')) {
                    cornerX = 0;
                    cornerY = 0;
                } else if (corner.classList.contains('bliss-gallery-corner-tr')) {
                    cornerX = rect.width;
                    cornerY = 0;
                } else if (corner.classList.contains('bliss-gallery-corner-bl')) {
                    cornerX = 0;
                    cornerY = rect.height;
                } else {
                    cornerX = rect.width;
                    cornerY = rect.height;
                }

                // Calculate distance
                const distance = Math.sqrt(Math.pow(x - cornerX, 2) + Math.pow(y - cornerY, 2));
                const maxDistance = Math.sqrt(Math.pow(rect.width, 2) + Math.pow(rect.height, 2));

                // Calculate opacity based on distance (closer = more visible)
                const opacity = 1 - (distance / maxDistance);
                corner.style.opacity = 0.2 + (opacity * 0.8);

                // Calculate rotation based on mouse position
                const rotateX = (y / rect.height - 0.5) * 10;
                const rotateY = (x / rect.width - 0.5) * 10;

                // Apply different rotations to each corner
                if (corner.classList.contains('bliss-gallery-corner-tl')) {
                    corner.style.transform = `rotate(${-rotateX - rotateY}deg)`;
                } else if (corner.classList.contains('bliss-gallery-corner-tr')) {
                    corner.style.transform = `rotate(${-rotateX + rotateY}deg)`;
                } else if (corner.classList.contains('bliss-gallery-corner-bl')) {
                    corner.style.transform = `rotate(${rotateX - rotateY}deg)`;
                } else {
                    corner.style.transform = `rotate(${rotateX + rotateY}deg)`;
                }
            });
        });

        // Reset corners on mouse leave
        item.addEventListener('mouseleave', function() {
            corners.forEach(corner => {
                corner.style.opacity = '0';
                corner.style.transform = 'rotate(0deg)';
            });
        });
    });

    // Animate gallery items on scroll
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate the gallery item
                entry.target.classList.add('bliss-gallery-visible');

                // Unobserve after animation
                galleryObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    // Create animation styles
    const styleAnimation = document.createElement('style');
    styleAnimation.textContent = `
        .bliss-gallery-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .bliss-gallery-visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleAnimation);

    // Start observing gallery items
    galleryItems.forEach(item => {
        galleryObserver.observe(item);
    });

    // Animation for CTA section
    const ctaSection = document.querySelector('.bliss-serenity-cta');

    if (ctaSection) {
        const ctaObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                ctaSection.classList.add('bliss-cta-visible');
                ctaObserver.unobserve(ctaSection);
            }
        }, { threshold: 0.3 });

        // Add animation styles
        const ctaAnimation = document.createElement('style');
        ctaAnimation.textContent = `
            .bliss-serenity-cta {
                opacity: 0;
                transform: translateY(40px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }

            .bliss-cta-visible {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(ctaAnimation);

        // Observe CTA section
        ctaObserver.observe(ctaSection);
    }

    // Create parallax effect for decorative elements
    const decorations = document.querySelectorAll('.bliss-serenity-decoration');

    window.addEventListener('scroll', function() {
        decorations.forEach(deco => {
            const scrollPosition = window.pageYOffset;
            const speed = deco.classList.contains('bliss-serenity-deco-1') ? 0.1 : 0.05;

            deco.style.transform = `translateY(${scrollPosition * speed}px)`;
        });
    });

    // Interactive polaroid effect
    galleryItems.forEach(item => {
        const polaroid = item.querySelector('.bliss-gallery-polaroid');

        if (polaroid) {
            item.addEventListener('mousemove', function(e) {
                // Get item dimensions
                const rect = item.getBoundingClientRect();

                // Calculate mouse position relative to item center
                const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
                const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

                // Apply subtle rotation to polaroid based on mouse position
                polaroid.style.transform = `translateX(-50%) translateY(10px) rotate(${0 + x * 5}deg)`;
            });

            // Reset on mouse leave
            item.addEventListener('mouseleave', function() {
                polaroid.style.transform = 'translateX(-50%) translateY(10px) rotate(-3deg)';
            });
        }
    });
});