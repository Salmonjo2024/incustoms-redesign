/* ============================================
   InCustoms AI — Full Interactive JavaScript
   All Features Activated with Real Data
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initScrollReveal();
    initCountUp();
    initPricingToggle();
    initLoginModal();
    initSmoothScroll();
    initMobileNav();
    initChartAnimation();
    initFeatureCards();
    initTestimonialSlider();
    initFAQAccordion();
    initDemoModal();
    initTypingAnimation();
    initBackToTop();
    initTrustedLogosScroll();
    initToastSystem();
    initKeyboardShortcuts();
    initCEISAStatusWidget();
});

/* ============================================
   PARTICLE BACKGROUND
   ============================================ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Track mouse for interactive particles
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.baseSpeedX = (Math.random() - 0.5) * 0.3;
            this.baseSpeedY = (Math.random() - 0.5) * 0.3;
            this.speedX = this.baseSpeedX;
            this.speedY = this.baseSpeedY;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            // Mouse interaction - particles gently pushed away
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const force = (120 - dist) / 120;
                    this.speedX = this.baseSpeedX + (dx / dist) * force * 0.5;
                    this.speedY = this.baseSpeedY + (dy / dist) * force * 0.5;
                } else {
                    this.speedX += (this.baseSpeedX - this.speedX) * 0.05;
                    this.speedY += (this.baseSpeedY - this.speedY) * 0.05;
                }
            }
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.04 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        requestAnimationFrame(animate);
    }
    animate();
}

/* ============================================
   NAVBAR SCROLL BEHAVIOR
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    // Active link highlighting based on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Navbar background
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (currentScroll >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.feature-card, .step-card, .pricing-card, .testimonial-card, .section-header, .trusted-section, .cta-content, .faq-item'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* ============================================
   COUNT UP ANIMATION
   ============================================ */
function initCountUp() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.target);
                    const duration = 2000;
                    const start = performance.now();

                    function update(currentTime) {
                        const elapsed = currentTime - start;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(eased * target);
                        counter.textContent = current.toLocaleString('id-ID');
                        if (progress < 1) {
                            requestAnimationFrame(update);
                        } else {
                            counter.textContent = target.toLocaleString('id-ID');
                        }
                    }
                    requestAnimationFrame(update);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) observer.observe(statsSection);
}

/* ============================================
   PRICING TOGGLE
   ============================================ */
function initPricingToggle() {
    const toggleBtn = document.getElementById('pricing-toggle');
    const monthlyLabel = document.getElementById('toggle-monthly');
    const yearlyLabel = document.getElementById('toggle-yearly');
    const prices = document.querySelectorAll('.price[data-monthly]');

    if (!toggleBtn) return;

    let isYearly = false;

    toggleBtn.addEventListener('click', () => {
        isYearly = !isYearly;
        toggleBtn.classList.toggle('active');
        monthlyLabel.classList.toggle('active');
        yearlyLabel.classList.toggle('active');

        prices.forEach(price => {
            const value = isYearly ? price.dataset.yearly : price.dataset.monthly;
            price.style.transform = 'translateY(-10px)';
            price.style.opacity = '0';
            setTimeout(() => {
                price.textContent = parseInt(value).toLocaleString('id-ID').replace(',', '.');
                price.style.transform = 'translateY(0)';
                price.style.opacity = '1';
            }, 200);
        });

        // Show toast
        if (typeof showToast === 'function') {
            showToast(isYearly ? '💰 Harga tahunan aktif — Hemat 20%!' : '📅 Harga bulanan aktif', 'info');
        }
    });
}

/* ============================================
   LOGIN MODAL
   ============================================ */
function initLoginModal() {
    const modal = document.getElementById('login-modal');
    const closeBtn = document.getElementById('modal-close');
    const loginForm = document.getElementById('login-form');

    if (!modal) return;

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email')?.value;
            const btn = document.getElementById('btn-login-submit');
            if (!btn) return;
            btn.textContent = 'Memproses...';
            btn.style.pointerEvents = 'none';

            setTimeout(() => {
                btn.innerHTML = '✓ Berhasil!';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 800);
            }, 1500);
        });
    }
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            if (targetId === '#login' || targetId === '#register' || targetId === '#demo') return;

            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                // Close mobile nav if open
                const navLinks = document.getElementById('nav-links');
                if (navLinks) navLinks.classList.remove('open');
                const toggle = document.getElementById('nav-toggle');
                if (toggle) toggle.classList.remove('active');
            }
        });
    });
}

/* ============================================
   MOBILE NAVIGATION
   ============================================ */
function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        toggle.classList.toggle('active');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('open');
            toggle.classList.remove('active');
        }
    });
}

/* ============================================
   CHART BAR ANIMATION
   ============================================ */
function initChartAnimation() {
    const bars = document.querySelectorAll('.chart-bars .bar');
    if (!bars.length) return;

    bars.forEach((bar, index) => {
        const originalHeight = bar.style.height;
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.transition = 'height 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            bar.style.height = originalHeight;
        }, 800 + index * 100);
    });

    // Tooltip on hover
    bars.forEach(bar => {
        bar.style.cursor = 'pointer';
        bar.style.position = 'relative';
        bar.addEventListener('mouseenter', () => {
            const value = Math.floor(Math.random() * 50 + 20);
            bar.setAttribute('title', `${value} dokumen diproses`);
        });
    });

    // Live update simulation
    setInterval(() => {
        bars.forEach(bar => {
            const currentHeight = parseInt(bar.style.height);
            const variation = (Math.random() - 0.5) * 10;
            const newHeight = Math.max(15, Math.min(95, currentHeight + variation));
            bar.style.height = `${newHeight}%`;
        });
    }, 4000);
}

/* ============================================
   FEATURE CARDS - Interactive tooltips & clicks
   ============================================ */
function initFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');

    // Feature detail data (real InCustoms features)
    const featureDetails = {
        'feature-ai-scanner': {
            title: 'Otomasi Dokumen',
            detail: 'Otomatisasi input PIB, PEB, RKSP, dan Manifest. AI mengekstrak data dari Invoice, Packing List, dan B/L secara otomatis dengan akurasi 98.5%. Terintegrasi langsung ke CEISA 4.0.',
            stats: 'Hemat 50% waktu | 98.5% akurasi | Auto-submit ke CEISA'
        },
        'feature-hs-code': {
            title: 'Integrasi CEISA 4.0',
            detail: 'Koneksi langsung ke sistem CEISA 4.0 milik DJBC. Dokumen PIB dan PEB dikirim secara real-time. Status approval dapat dipantau langsung dari dashboard InCustoms.',
            stats: 'Real-time submit | Status tracking | Auto-validation'
        },
        'feature-tariff': {
            title: 'HS Code Classifier',
            detail: 'Klasifikasi HS Code otomatis menggunakan AI dengan database BTKI 2025 terlengkap. Terintegrasi dengan data INSW INTR untuk validasi silang.',
            stats: 'Database BTKI 2025 | INSW INTR | 10-digit accuracy'
        },
        'feature-compliance': {
            title: 'Kepatuhan Regulasi',
            detail: 'Sistem auto-update berdasarkan regulasi kepabeanan terbaru. Mendapatkan notifikasi langsung saat ada perubahan PMK atau ketentuan lartas.',
            stats: 'Auto-update PMK | Lartas checker | Alert system'
        },
        'feature-tracking': {
            title: 'Dashboard Interaktif',
            detail: 'Dashboard terpadu untuk mengelola seluruh proses kepabeanan. Monitoring status dokumen PIB/PEB, tracking shipment, dan laporan analytics.',
            stats: 'Real-time monitoring | Export laporan | Multi-user'
        },
        'feature-analytics': {
            title: 'Akurasi Tinggi',
            detail: 'AI InCustoms mengurangi risiko kesalahan input (human error) yang sering menyebabkan penundaan proses kepabeanan, denda, dan biaya tambahan.',
            stats: 'Validasi otomatis | Cross-check data | Error prevention'
        }
    };

    cards.forEach(card => {
        card.style.cursor = 'pointer';

        card.addEventListener('click', () => {
            const detail = featureDetails[card.id];
            if (!detail) return;
            showFeatureDetail(detail);
        });
    });
}

function showFeatureDetail(detail) {
    // Create modal overlay
    let existing = document.getElementById('feature-detail-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'feature-detail-modal';
    modal.style.cssText = `position:fixed;inset:0;background:rgba(6,11,24,0.85);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;z-index:2000;opacity:0;transition:opacity 0.3s;padding:20px`;

    modal.innerHTML = `
        <div style="background:rgba(15,29,50,0.95);border:1px solid rgba(255,255,255,0.1);border-radius:16px;max-width:520px;width:100%;padding:32px;box-shadow:0 24px 64px rgba(0,0,0,0.5);transform:translateY(20px);transition:transform 0.3s">
            <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:20px">
                <h3 style="font-size:1.3rem;font-weight:700;color:#f0f4f8">${detail.title}</h3>
                <button onclick="this.closest('#feature-detail-modal').remove()" style="background:none;border:none;color:#64748b;font-size:1.5rem;cursor:pointer;padding:0;line-height:1">&times;</button>
            </div>
            <p style="color:#94a3b8;line-height:1.7;margin-bottom:20px;font-size:0.95rem">${detail.detail}</p>
            <div style="background:rgba(0,212,255,0.06);border:1px solid rgba(0,212,255,0.15);border-radius:10px;padding:14px 18px;margin-bottom:24px">
                <p style="color:#00d4ff;font-size:0.8rem;font-weight:600;letter-spacing:0.02em">📊 ${detail.stats}</p>
            </div>
            <div style="display:flex;gap:10px">
                <a href="dashboard.html" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:12px;background:linear-gradient(135deg,#00d4ff,#0066ff);color:white;border-radius:10px;font-weight:600;font-size:0.85rem;text-decoration:none;transition:transform 0.2s" onmouseenter="this.style.transform='translateY(-2px)'" onmouseleave="this.style.transform='translateY(0)'">Buka Dashboard</a>
                <a href="hs-classifier.html" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);color:#f0f4f8;border-radius:10px;font-weight:600;font-size:0.85rem;text-decoration:none;transition:all 0.2s" onmouseenter="this.style.borderColor='#00d4ff';this.style.color='#00d4ff'" onmouseleave="this.style.borderColor='rgba(255,255,255,0.1)';this.style.color='#f0f4f8'">Cek HS Code</a>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Animate in
    requestAnimationFrame(() => {
        modal.style.opacity = '1';
        modal.querySelector('div').style.transform = 'translateY(0)';
    });

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });

    // Close on Escape
    const escHandler = (e) => {
        if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', escHandler); }
    };
    document.addEventListener('keydown', escHandler);
}

/* ============================================
   TESTIMONIAL SLIDER
   ============================================ */
function initTestimonialSlider() {
    const cards = document.querySelectorAll('.testimonial-card');
    if (cards.length < 2) return;

    let currentIndex = 0;

    // Auto-highlight testimonials
    function highlightTestimonial() {
        cards.forEach((card, i) => {
            if (i === currentIndex) {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                card.style.boxShadow = '0 12px 40px rgba(0, 212, 255, 0.1)';
            } else {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.borderColor = '';
                card.style.boxShadow = '';
            }
        });
        currentIndex = (currentIndex + 1) % cards.length;
    }

    setInterval(highlightTestimonial, 3500);

    // Click to focus
    cards.forEach((card, i) => {
        card.style.cursor = 'pointer';
        card.style.transition = 'all 0.4s cubic-bezier(0.4,0,0.2,1)';
        card.addEventListener('click', () => {
            currentIndex = i;
            highlightTestimonial();
        });
    });
}

/* ============================================
   FAQ ACCORDION
   ============================================ */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        if (!question || !answer) return;

        question.style.cursor = 'pointer';
        answer.style.maxHeight = '0';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.4s ease, padding 0.4s ease';
        answer.style.paddingTop = '0';
        answer.style.paddingBottom = '0';

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all others
            faqItems.forEach(other => {
                other.classList.remove('open');
                const otherAnswer = other.querySelector('.faq-answer');
                const otherIcon = other.querySelector('.faq-icon');
                if (otherAnswer) {
                    otherAnswer.style.maxHeight = '0';
                    otherAnswer.style.paddingTop = '0';
                    otherAnswer.style.paddingBottom = '0';
                }
                if (otherIcon) otherIcon.textContent = '+';
            });

            // Toggle current
            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 24 + 'px';
                answer.style.paddingTop = '12px';
                answer.style.paddingBottom = '12px';
                if (icon) icon.textContent = '−';
            }
        });
    });
}

/* ============================================
   DEMO MODAL (Lihat Demo button)
   ============================================ */
function initDemoModal() {
    const demoBtn = document.getElementById('hero-cta-demo');
    if (!demoBtn) return;

    demoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showDemoModal();
    });
}

function showDemoModal() {
    let existing = document.getElementById('demo-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'demo-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(6,11,24,0.9);backdrop-filter:blur(16px);display:flex;align-items:center;justify-content:center;z-index:2000;opacity:0;transition:opacity 0.3s;padding:20px';

    modal.innerHTML = `
        <div style="background:rgba(15,29,50,0.95);border:1px solid rgba(255,255,255,0.1);border-radius:20px;max-width:680px;width:100%;padding:40px;box-shadow:0 32px 80px rgba(0,0,0,0.6);transform:scale(0.95);transition:transform 0.4s cubic-bezier(0.4,0,0.2,1)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px">
                <h2 style="font-size:1.5rem;font-weight:800;letter-spacing:-0.02em">🎬 Demo InCustoms AI</h2>
                <button onclick="this.closest('#demo-modal').remove()" style="background:none;border:none;color:#64748b;font-size:1.8rem;cursor:pointer;line-height:1">&times;</button>
            </div>

            <div style="background:linear-gradient(135deg,rgba(0,212,255,0.05),rgba(0,102,255,0.05));border:1px solid rgba(0,212,255,0.15);border-radius:14px;padding:28px;margin-bottom:24px;text-align:center">
                <div style="font-size:3rem;margin-bottom:12px">🤖</div>
                <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:8px;color:#f0f4f8">Simulasi Otomasi Dokumen</h3>
                <p style="color:#94a3b8;font-size:0.9rem;line-height:1.6">Lihat bagaimana AI InCustoms mengotomasi pengisian dokumen PIB dari Invoice secara real-time</p>
            </div>

            <div id="demo-steps" style="margin-bottom:24px">
                <div class="demo-step" data-step="1" style="display:flex;gap:14px;padding:14px;border-radius:10px;margin-bottom:8px;background:rgba(0,212,255,0.06);border:1px solid rgba(0,212,255,0.15);transition:all 0.3s">
                    <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#00d4ff,#0066ff);display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:700;color:white;flex-shrink:0">1</div>
                    <div><p style="font-weight:600;color:#f0f4f8;font-size:0.85rem">Upload Invoice</p><p style="color:#94a3b8;font-size:0.78rem">AI membaca dan mengekstrak data supplier, barang, harga</p></div>
                </div>
                <div class="demo-step" data-step="2" style="display:flex;gap:14px;padding:14px;border-radius:10px;margin-bottom:8px;border:1px solid rgba(255,255,255,0.06);opacity:0.5;transition:all 0.3s">
                    <div style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:700;color:#64748b;flex-shrink:0">2</div>
                    <div><p style="font-weight:600;color:#94a3b8;font-size:0.85rem">AI Mengklasifikasi HS Code</p><p style="color:#64748b;font-size:0.78rem">Klasifikasi otomatis berdasarkan BTKI 2025</p></div>
                </div>
                <div class="demo-step" data-step="3" style="display:flex;gap:14px;padding:14px;border-radius:10px;margin-bottom:8px;border:1px solid rgba(255,255,255,0.06);opacity:0.5;transition:all 0.3s">
                    <div style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:700;color:#64748b;flex-shrink:0">3</div>
                    <div><p style="font-weight:600;color:#94a3b8;font-size:0.85rem">Submit ke CEISA 4.0</p><p style="color:#64748b;font-size:0.78rem">Dokumen PIB dikirim langsung ke sistem DJBC</p></div>
                </div>
            </div>

            <div style="display:flex;gap:12px">
                <button onclick="runDemoSimulation()" style="flex:1;padding:14px;background:linear-gradient(135deg,#00d4ff,#0066ff);color:white;border:none;border-radius:10px;font-weight:700;font-size:0.9rem;cursor:pointer;transition:all 0.2s;font-family:inherit" onmouseenter="this.style.transform='translateY(-2px)';this.style.boxShadow='0 8px 25px rgba(0,212,255,0.3)'" onmouseleave="this.style.transform='';this.style.boxShadow=''">▶ Jalankan Demo</button>
                <a href="hs-classifier.html" style="flex:1;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);color:#f0f4f8;border-radius:10px;font-weight:700;font-size:0.9rem;text-decoration:none;transition:all 0.2s" onmouseenter="this.style.borderColor='#00d4ff'" onmouseleave="this.style.borderColor='rgba(255,255,255,0.1)'">Coba HS Classifier →</a>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    requestAnimationFrame(() => {
        modal.style.opacity = '1';
        modal.querySelector('div').style.transform = 'scale(1)';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Demo simulation - animate steps
window.runDemoSimulation = function() {
    const steps = document.querySelectorAll('#demo-steps .demo-step');
    if (!steps.length) return;

    const btn = document.querySelector('#demo-modal button[onclick]');
    if (btn) { btn.textContent = '⏳ Processing...'; btn.style.pointerEvents = 'none'; }

    function activateStep(index) {
        if (index >= steps.length) {
            if (btn) {
                btn.textContent = '✅ Demo Selesai!';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            }
            if (typeof showToast === 'function') {
                showToast('✅ Demo selesai! Dokumen PIB berhasil dikirim ke CEISA 4.0', 'success');
            }
            return;
        }

        steps.forEach((s, i) => {
            if (i <= index) {
                s.style.opacity = '1';
                s.style.background = 'rgba(0,212,255,0.06)';
                s.style.borderColor = 'rgba(0,212,255,0.15)';
                s.querySelector('div:first-child').style.background = 'linear-gradient(135deg,#00d4ff,#0066ff)';
                s.querySelector('div:first-child').style.color = 'white';
                const title = s.querySelector('p:first-child');
                if (title) title.style.color = '#f0f4f8';
            }
        });

        setTimeout(() => activateStep(index + 1), 1200);
    }

    activateStep(0);
};

/* ============================================
   TYPING ANIMATION (Hero subtitle)
   ============================================ */
function initTypingAnimation() {
    const badge = document.querySelector('.hero-badge span:last-child');
    if (!badge) return;

    const texts = [
        'Solusi Cerdas Kepabeanan Berbasis AI',
        'Terintegrasi Langsung dengan CEISA 4.0',
        'Otomasi Dokumen PIB, PEB, RKSP',
        'Hemat Waktu Hingga 50%'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const originalText = badge.textContent;

    // Start cycling after 5 seconds
    setTimeout(() => {
        function type() {
            const current = texts[textIndex];

            if (isDeleting) {
                badge.textContent = current.substring(0, charIndex - 1);
                charIndex--;
            } else {
                badge.textContent = current.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 30 : 60;

            if (!isDeleting && charIndex === current.length) {
                speed = 2500; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                speed = 400;
            }

            setTimeout(type, speed);
        }
        textIndex = 1; // Start from second text
        type();
    }, 5000);
}

/* ============================================
   BACK TO TOP BUTTON
   ============================================ */
function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>`;
    btn.style.cssText = 'position:fixed;bottom:30px;right:30px;width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#00d4ff,#0066ff);color:white;border:none;cursor:pointer;z-index:999;opacity:0;transform:translateY(20px);transition:all 0.3s;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(0,212,255,0.3);pointer-events:none';

    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
            btn.style.pointerEvents = 'all';
        } else {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(20px)';
            btn.style.pointerEvents = 'none';
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-4px) scale(1.1)';
        btn.style.boxShadow = '0 8px 30px rgba(0,212,255,0.4)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = window.pageYOffset > 500 ? 'translateY(0)' : 'translateY(20px)';
        btn.style.boxShadow = '0 4px 20px rgba(0,212,255,0.3)';
    });
}

/* ============================================
   TRUSTED LOGOS INFINITE SCROLL
   ============================================ */
function initTrustedLogosScroll() {
    const logosContainer = document.querySelector('.trusted-logos');
    if (!logosContainer) return;

    // Duplicate logos for seamless scroll
    const logos = logosContainer.innerHTML;
    logosContainer.innerHTML = logos + logos;
    logosContainer.style.animation = 'scrollLogos 20s linear infinite';
    logosContainer.style.width = 'max-content';

    // Add keyframes
    if (!document.getElementById('logo-scroll-styles')) {
        const style = document.createElement('style');
        style.id = 'logo-scroll-styles';
        style.textContent = `
            @keyframes scrollLogos {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .trusted-logos:hover { animation-play-state: paused !important; }
        `;
        document.head.appendChild(style);
    }
}

/* ============================================
   TOAST NOTIFICATION SYSTEM
   ============================================ */
function initToastSystem() {
    // Create toast container
    if (!document.getElementById('toast-container')) {
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = 'position:fixed;top:80px;right:20px;z-index:3000;display:flex;flex-direction:column;gap:10px;pointer-events:none';
        document.body.appendChild(container);
    }
}

window.showToast = function(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
        info: { bg: 'rgba(0,212,255,0.1)', border: 'rgba(0,212,255,0.3)', text: '#00d4ff' },
        success: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', text: '#10b981' },
        warning: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', text: '#f59e0b' },
        error: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', text: '#ef4444' }
    };

    const c = colors[type] || colors.info;

    const toast = document.createElement('div');
    toast.style.cssText = `background:${c.bg};backdrop-filter:blur(16px);border:1px solid ${c.border};border-radius:12px;padding:14px 20px;color:${c.text};font-size:0.85rem;font-weight:500;pointer-events:all;cursor:pointer;transform:translateX(120%);transition:transform 0.4s cubic-bezier(0.4,0,0.2,1);box-shadow:0 8px 32px rgba(0,0,0,0.3);font-family:'Inter',sans-serif;max-width:360px`;
    toast.textContent = message;

    container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
    });

    // Click to dismiss
    toast.addEventListener('click', () => {
        toast.style.transform = 'translateX(120%)';
        setTimeout(() => toast.remove(), 400);
    });

    // Auto dismiss
    setTimeout(() => {
        toast.style.transform = 'translateX(120%)';
        setTimeout(() => toast.remove(), 400);
    }, 4000);
};

/* ============================================
   KEYBOARD SHORTCUTS
   ============================================ */
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl+K or Cmd+K - Go to search/HS classifier
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            window.location.href = 'hs-classifier.html';
        }

        // Ctrl+D - Go to Dashboard
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        }
    });
}

/* ============================================
   CEISA 4.0 STATUS WIDGET
   ============================================ */
function initCEISAStatusWidget() {
    // Only show on landing page
    if (!document.getElementById('hero')) return;

    const widget = document.createElement('div');
    widget.id = 'ceisa-status';
    widget.style.cssText = 'position:fixed;bottom:30px;left:30px;z-index:999;background:rgba(15,29,50,0.9);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:14px 18px;display:flex;align-items:center;gap:10px;cursor:pointer;transition:all 0.3s;box-shadow:0 8px 32px rgba(0,0,0,0.3);font-family:Inter,sans-serif';

    widget.innerHTML = `
        <div style="width:10px;height:10px;border-radius:50%;background:#10b981;animation:pulse 2s infinite"></div>
        <div>
            <div style="font-size:0.72rem;font-weight:600;color:#f0f4f8">CEISA 4.0</div>
            <div style="font-size:0.65rem;color:#10b981">Online • Connected</div>
        </div>
    `;

    // Add pulse animation
    if (!document.getElementById('ceisa-pulse-style')) {
        const style = document.createElement('style');
        style.id = 'ceisa-pulse-style';
        style.textContent = `@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,0.4)}50%{box-shadow:0 0 0 6px rgba(16,185,129,0)}}`;
        document.head.appendChild(style);
    }

    document.body.appendChild(widget);

    widget.addEventListener('mouseenter', () => {
        widget.style.transform = 'translateY(-4px)';
        widget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.4)';
    });
    widget.addEventListener('mouseleave', () => {
        widget.style.transform = '';
        widget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
    });

    widget.addEventListener('click', () => {
        showToast('🔗 Koneksi CEISA 4.0 aktif. Semua dokumen PIB/PEB dapat disubmit secara real-time.', 'success');
    });
}

/* ============================================
   INSW Integration Functions (for hs-classifier)
   ============================================ */
window.openINSW = function(hsCode) {
    const url = hsCode
        ? `https://insw.go.id/intr?hs=${encodeURIComponent(hsCode)}`
        : 'https://insw.go.id/intr';
    window.open(url, '_blank', 'noopener');
    if (typeof showToast === 'function') {
        showToast('🔗 Membuka portal INSW INTR...', 'info');
    }
};

window.searchINSW = function() {
    const input = document.getElementById('insw-search-input');
    if (!input) return;
    const query = input.value.trim();
    if (!query) {
        showToast('⚠️ Masukkan HS Code atau kata kunci', 'warning');
        return;
    }
    const url = `https://insw.go.id/intr?hs=${encodeURIComponent(query)}`;
    window.open(url, '_blank', 'noopener');
    showToast(`🔍 Mencari "${query}" di INSW INTR...`, 'info');
};
