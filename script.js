        (function () {
            'use strict';
            emailjs.init("_DzWtEOxf2Zxc8VxS");

            // ===== ELEMENTS =====
            const navbar = document.getElementById('navbar');
            const navToggle = document.getElementById('navToggle');
            const navLinks = document.getElementById('navLinks');
            const form = document.getElementById('subscribeForm');
            const nameInput = document.getElementById('nameInput');
            const emailInput = document.getElementById('emailInput');
            const cityInput = document.getElementById("cityInput");

            const messageInput = document.getElementById("messageInput");
            const phoneInput = document.getElementById('phoneInput');
            const formSection = document.getElementById('formSection');
            const toastContainer = document.getElementById('toastContainer');
            const backToTop = document.getElementById('backToTop');

            // ===== MOBILE NAV TOGGLE =====
            navToggle.addEventListener('click', function () {
                this.classList.toggle('active');
                navLinks.classList.toggle('open');
            });

            // Close nav on link click (mobile)
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    navToggle.classList.remove('active');
                    navLinks.classList.remove('open');
                });
            });

            // ===== NAVBAR SCROLL EFFECT =====
            window.addEventListener('scroll', function () {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Back to top button
                if (window.scrollY > 500) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });

            // ===== BACK TO TOP =====
            backToTop.addEventListener('click', function () {
                window.scrollTo({top: 0, behavior: 'smooth'});
            });

            // ===== TOAST SYSTEM =====
            function showToast(message, type = 'success') {
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;

                const icons = {
                    success: 'fa-check-circle',
                    error: 'fa-exclamation-circle',
                    info: 'fa-info-circle'
                };

                toast.innerHTML = `
                    <i class="fas ${icons[type] || icons.success}"></i>
                    <span>${message}</span>
                `;

                toastContainer.appendChild(toast);

                setTimeout(() => {
                    toast.classList.add('show');
                }, 50);

                setTimeout(() => {
                    toast.classList.remove('show');
                    setTimeout(() => {
                        toast.remove();
                    }, 500);
                }, 4000);
            }

            // ===== SCROLL TO FORM =====
            function scrollToForm() {
                formSection.scrollIntoView({behavior: 'smooth', block: 'center'});
                formSection.classList.add('highlighted');
                setTimeout(() => {
                    nameInput.focus();
                }, 500);
                setTimeout(() => {
                    formSection.classList.remove('highlighted');
                }, 3000);
            }

            // ===== FORM SUBMIT =====
            function handleSubmit(e) {
                e.preventDefault();

                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                const phone = phoneInput.value.trim();

                if (!name || !email || !phone) {
                    showToast('⚠️ Please fill in all fields', 'error');
                    return;
                }

                if (!email.includes('@') || !email.includes('.')) {
                    showToast('⚠️ Please enter a valid email', 'error');
                    return;
                }

                if (name.length < 3) {
                    showToast("Name must be at least 3 characters.", "error");
                    return;
                }


                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailRegex.test(email)) {
                    showToast("Please enter a valid email.", "error");
                    return;
                }

                const phoneRegex = /^[0-9]+$/;

                if (!phoneRegex.test(phone)) {
                    showToast("Phone number should contain only digits.", "error");
                    return;
                }

                if (phone.length < 10 || phone.length > 15) {
                    showToast("Phone number must be between 10 and 15 digits.", "error");
                    return;
                }
                const city = cityInput.value.trim();

                if (!city) {
                    showToast("Please enter your city.", "error");
                    return;
                }



                const btn = document.getElementById('formSubmitBtn');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                btn.disabled = true;

                emailjs.send("service_8za1hz6", "template_niv405g", {
                    name: name,
                    email: email,
                    phone: phone,
                    city: cityInput.value,
                    message: messageInput.value
                })
                    .then(() => {

                        showToast('✅ Thanks for subscribing!', 'success');

                        form.reset();

                        btn.innerHTML = originalText;
                        btn.disabled = false;

                    })
                    .catch((error) => {

                        console.log(error);

                        showToast('❌ Failed to send request!', 'error');

                        btn.innerHTML = originalText;
                        btn.disabled = false;

                    });
            }

            // ===== EVENT LISTENERS =====
            form.addEventListener('submit', handleSubmit);

            document.getElementById('heroCtaBtn').addEventListener('click', scrollToForm);
            document.getElementById('ctaRepeatBtn').addEventListener('click', scrollToForm);
            document.getElementById('navCtaBtn').addEventListener('click', scrollToForm);
            // document.getElementById("brochureBtn").addEventListener("click", function () {

            //     const link = document.createElement("a");

            //     link.href = "TechSpark_Brochure.pdf";
            //     link.download = "TechSpark_Brochure.pdf";

            //     document.body.appendChild(link);
            //     link.click();
            //     document.body.removeChild(link);
            // });

            document.getElementById("brochureBtn").addEventListener("click", function () {

                const link = document.createElement("a");
                link.href = "./TechSpark_Brochure.pdf";
                link.setAttribute("download", "TechSpark_Brochure.pdf");

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

            });

            // document.getElementById("heroOutlineBtn").addEventListener("click", function () {
            //     document.getElementById("features").scrollIntoView({
            //         behavior: "smooth"
            //     });
            // });



            document.getElementById('heroOutlineBtn').addEventListener('click', function () {
                showToast('🎥 Overview video coming soon!', 'info');
            });


            // ===== SCROLL ANIMATIONS =====
            const fadeElements = document.querySelectorAll('.fade-in');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {threshold: 0.1});

            fadeElements.forEach(el => observer.observe(el));

            // ===== ACTIVE NAV LINK - SCROLL SPY =====
            const sections = document.querySelectorAll('section[id]');
            const navLinkElements = document.querySelectorAll('.nav-links a');

            function updateActiveLink() {
                let current = '';
                const scrollY = window.scrollY + 120;

                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;

                    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                        current = section.getAttribute('id');
                    }
                });

                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            }

            window.addEventListener('scroll', updateActiveLink);
            window.addEventListener('load', updateActiveLink);

            // ===== SMOOTH SCROLL FOR NAV LINKS =====
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    const target = document.querySelector(targetId);
                    if (target) {
                        target.scrollIntoView({behavior: 'smooth'});
                    }
                });
            });

            // ===== TRACKING PLACEHOLDERS =====
            console.log('✅ Premium Landing Page Ready');
            console.log('📊 Google Analytics & Facebook Pixel placeholders active');



            const counters = document.querySelectorAll(".counter");

            const counterObserver = new IntersectionObserver((entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const counter = entry.target;

                    const target = parseFloat(counter.dataset.target);
                    const suffix = counter.dataset.suffix || "";

                    let current = 0;

                    const increment = target / 100;

                    const updateCounter = () => {

                        current += increment;

                        if (current >= target) {

                            counter.textContent = target + suffix;

                        } else {

                            if (target % 1 !== 0) {
                                counter.textContent = current.toFixed(1) + suffix;
                            } else {
                                counter.textContent = Math.floor(current) + suffix;
                            }

                            requestAnimationFrame(updateCounter);
                        }

                    };

                    updateCounter();

                    counterObserver.unobserve(counter);

                });

            }, {
                threshold: 0.5
            });

            counters.forEach(counter => counterObserver.observe(counter));






            // ===== FAQ =====

            document.querySelectorAll(".faq-question").forEach(question => {

                question.addEventListener("click", () => {

                    const item = question.parentElement;

                    document.querySelectorAll(".faq-item").forEach(faq => {

                        if (faq !== item) {
                            faq.classList.remove("active");
                        }

                    });

                    item.classList.toggle("active");

                });

            });

            // Google Analytics placeholder
            // gtag('config', 'UA-XXXXXXXXX-Y');

            // Facebook Pixel placeholder
            // fbq('init', '1234567890');
            // fbq('track', 'Lead');

        })();
        
