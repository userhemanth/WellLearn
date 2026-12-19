(() => {
    // 1. Mobile Drawer Toggle
    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => {
            const open = drawer.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', String(open));
        });
    }

    // 2. Hero Platform Segmented Toggle (Windows / macOS)
    const platformBtns = document.querySelectorAll('[data-platform-tab]');
    const platformCopy = document.getElementById('hero-platform-copy');
    const primaryCta = document.getElementById('hero-primary-cta');

    if (platformBtns.length > 0 && platformCopy && primaryCta) {
        const platformData = {
            win: {
                copy: 'Dual-stream Web Audio loopback + microphone capture, always-on-top content protection, and instant Squirrel installer for Windows 10 & 11.',
                label: 'Download for Windows',
                href: 'download.html#windows',
            },
            mac: {
                copy: 'Native Core Audio capture via SystemAudioDump, hidden from Mission Control, and native ⌘ Cmd shortcuts for macOS 13+ (Apple Silicon & Intel).',
                label: 'Download for Mac (.dmg)',
                href: 'download.html#mac',
            },
        };

        platformBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                platformBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const key = btn.getAttribute('data-platform-tab');
                const info = platformData[key];
                if (!info) return;
                platformCopy.textContent = info.copy;
                primaryCta.href = info.href;
                primaryCta.innerHTML = `${info.label} <span class="arrow-circle arrow-circle-lime">↗</span>`;
                const modKey = document.getElementById('hero-mod-key');
                if (modKey) modKey.textContent = key === 'mac' ? '⌘' : 'Ctrl';
            });
        });
    }

    // 3. Case Study 01 Interactive Live Modifier Pills
    const caseModBtns = document.querySelectorAll('[data-case-mod]');
    const caseModOutput = document.getElementById('case-mod-output');
    if (caseModBtns.length > 0 && caseModOutput) {
        const modTexts = {
            DEFAULT:
                '<strong>Default:</strong> Single-pass O(n) runtime with O(1) average hash map lookups and O(n) extra space. Handles negatives and duplicates cleanly.',
            SHORT:
                '<strong>SHORT (20s):</strong> Store each number in a hash map so you can check if its complement exists in O(1) — dropping O(n²) down to O(n).',
            DEEP:
                '<strong>DEEP:</strong> Check <code>seen.has(need)</code> before inserting <code>nums[i]</code> to avoid reusing an index. If sorting is allowed, two pointers achieves O(1) extra space in O(n log n).',
            EXPLAIN:
                '<strong>EXPLAIN:</strong> Imagine keeping a notebook of every puzzle piece you already saw so you can instantly look up the exact missing match on one pass.',
        };

        caseModBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                caseModBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const mod = btn.getAttribute('data-case-mod');
                caseModOutput.innerHTML = modTexts[mod] || modTexts.DEFAULT;
            });
        });
    }

    // 4. Shared Accordion Handler (Setup Curriculum & FAQ)
    document.querySelectorAll('.acc-list').forEach(list => {
        const items = list.querySelectorAll('.acc-item');
        items.forEach(item => {
            const trigger = item.querySelector('.acc-trigger');
            const icon = item.querySelector('.acc-icon');
            if (!trigger) return;
            trigger.addEventListener('click', () => {
                const isOpen = item.classList.toggle('open');
                trigger.setAttribute('aria-expanded', String(isOpen));
                if (icon) icon.textContent = isOpen ? '×' : '+';
            });
        });
    });

    // 5. Highlights / Use-Case Quote Carousel
    const qPrev = document.getElementById('quote-prev');
    const qNext = document.getElementById('quote-next');
    if (qPrev && qNext) {
        const slides = [
            {
                tag: 'CODING INTERVIEWS',
                text: '"Instead of freezing on Big-O or edge cases during mock interviews, WellLearn breaks down the intuition and talking points in plain English right beside my editor."',
                author: 'Interview Prep Profile',
                meta: 'SHORT · DEEP · FOLLOW-UP modifiers',
            },
            {
                tag: 'ONLINE LECTURES',
                text: '"Speaker-only loopback listens to 90-minute webinars and distills dense architecture slides into crisp notes without interrupting the video."',
                author: 'Study & Meeting Mode',
                meta: '24 kHz PCM · Google Gemini Live',
            },
            {
                tag: 'EXAM & SQL PREP',
                text: '"Press Ctrl + Enter on a tricky SQL query or diagram and get a step-by-step explanation in any of 30 supported languages."',
                author: 'Exam Assistant Profile',
                meta: 'English · Hindi · Tamil · Telugu & more',
            },
        ];

        let idx = 0;
        const renderSlide = () => {
            const s = slides[idx];
            document.getElementById('quote-tag').textContent = s.tag;
            document.getElementById('quote-text').textContent = s.text;
            document.getElementById('quote-author').textContent = s.author;
            document.getElementById('quote-meta').textContent = s.meta;
        };

        qPrev.addEventListener('click', () => {
            idx = (idx - 1 + slides.length) % slides.length;
            renderSlide();
        });

        qNext.addEventListener('click', () => {
            idx = (idx + 1) % slides.length;
            renderSlide();
        });
    }

    // 6. Copy SHA-256 Hash Buttons (Download Page)
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const targetId = btn.getAttribute('data-copy');
            const el = document.getElementById(targetId);
            if (!el) return;
            try {
                await navigator.clipboard.writeText(el.textContent.trim());
                const prev = btn.textContent;
                btn.textContent = 'Copied!';
                setTimeout(() => {
                    btn.textContent = prev;
                }, 1800);
            } catch {
                btn.textContent = 'Select & Copy';
            }
        });
    });

    // 7. Firebase Auth Navbar Profile Avatar
    const authLinks = document.querySelectorAll('.nav-links a[href="login.html"], .mobile-drawer a[href="login.html"]');
    if (authLinks.length > 0) {
        const AUTH_STORAGE_KEY = 'welllearn_user';

        const makeInitialBadge = label => {
            const span = document.createElement('span');
            span.className = 'nav-auth-initial';
            span.textContent = (label || 'U').trim().charAt(0).toUpperCase() || 'U';
            return span;
        };

        const makeAvatarVisual = (user, label) => {
            if (user.photoURL) {
                const img = document.createElement('img');
                img.className = 'nav-auth-avatar';
                img.src = user.photoURL;
                img.alt = label;
                img.referrerPolicy = 'no-referrer';
                img.addEventListener('error', () => {
                    img.replaceWith(makeInitialBadge(label));
                });
                return img;
            }
            return makeInitialBadge(label);
        };

        const renderAuthLinks = user => {
            authLinks.forEach(link => {
                const inDrawer = Boolean(link.closest('.mobile-drawer'));
                if (!user) {
                    link.classList.remove('nav-auth-avatar-link', 'mobile-auth-link');
                    link.textContent = 'Login';
                    link.removeAttribute('title');
                    link.setAttribute('aria-label', 'Login');
                    return;
                }

                const label = user.displayName || user.email || 'Account';
                link.textContent = '';
                link.title = `Signed in as ${label}`;
                link.setAttribute('aria-label', `Account (${label})`);

                if (inDrawer) {
                    link.classList.add('mobile-auth-link');
                    link.appendChild(makeAvatarVisual(user, label));
                    const text = document.createElement('span');
                    text.textContent = label;
                    link.appendChild(text);
                } else {
                    link.classList.add('nav-auth-avatar-link');
                    link.appendChild(makeAvatarVisual(user, label));
                }
            });
        };

        try {
            const cached = localStorage.getItem(AUTH_STORAGE_KEY);
            if (cached) renderAuthLinks(JSON.parse(cached));
        } catch {
            // Ignore malformed localStorage cache
        }

        (async () => {
            try {
                const [{ initializeApp, getApps }, { getAuth, onAuthStateChanged }] = await Promise.all([
                    import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
                    import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'),
                ]);
                const firebaseConfig = {
                    apiKey: 'AIzaSyCUjwUaVn1DP0e75hs5CMMs9iyKzQQXNB0',
                    authDomain: 'welllearn.firebaseapp.com',
                    projectId: 'welllearn',
                    storageBucket: 'welllearn.firebasestorage.app',
                    messagingSenderId: '366521274115',
                    appId: '1:366521274115:web:086c047c93dfefabc22336',
                    measurementId: 'G-P7SWH0SW3F',
                };
                const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
                const auth = getAuth(app);
                onAuthStateChanged(auth, user => {
                    if (user) {
                        const info = {
                            displayName: user.displayName || '',
                            email: user.email || '',
                            photoURL: user.photoURL || '',
                        };
                        try {
                            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(info));
                        } catch {
                            // Ignore storage quota errors
                        }
                        renderAuthLinks(info);
                    } else {
                        try {
                            localStorage.removeItem(AUTH_STORAGE_KEY);
                        } catch {
                            // Ignore storage errors
                        }
                        renderAuthLinks(null);
                    }
                });
            } catch {
                // Keep cached state if Firebase SDK cannot load
            }
        })();
    }

    // 8. Support & Payment Links (UPI QR, Buy Me a Coffee, PayPal)
    // Update these values with your real UPI ID and payment URLs:
    const PAYMENT_CONFIG = {
        upiId: 'hemanth@upi',
        upiPayeeName: 'WellLearn',
        upiNote: 'Support WellLearn',
        upiQrImage: '', // Optional local image path (e.g. 'assets/upi-qr.png'); empty = auto-generate QR
        buyMeACoffeeUrl: 'https://www.buymeacoffee.com/userhemanth',
        paypalUrl: 'https://paypal.me/userhemanth',
    };

    const bmcLink = document.querySelector('[data-payment-link="buyMeACoffee"]');
    if (bmcLink && PAYMENT_CONFIG.buyMeACoffeeUrl) {
        bmcLink.href = PAYMENT_CONFIG.buyMeACoffeeUrl;
    }

    const paypalLink = document.querySelector('[data-payment-link="paypal"]');
    if (paypalLink && PAYMENT_CONFIG.paypalUrl) {
        paypalLink.href = PAYMENT_CONFIG.paypalUrl;
    }

    const upiQrImg = document.getElementById('upi-qr-img');
    const upiIdText = document.getElementById('upi-id-text');
    const upiPayBtn = document.getElementById('upi-pay-btn');
    const upiAmountBtns = document.querySelectorAll('[data-upi-amount]');
    const upiCustomInput = document.getElementById('upi-custom-amount');

    if (upiQrImg && upiIdText && upiPayBtn) {
        upiIdText.textContent = PAYMENT_CONFIG.upiId;
        let selectedAmount = 199;

        const updateUpi = amount => {
            const validAmount = Number.isFinite(amount) && amount > 0 ? Math.round(amount) : 199;
            selectedAmount = validAmount;
            const upiUri =
                `upi://pay?pa=${encodeURIComponent(PAYMENT_CONFIG.upiId)}` +
                `&pn=${encodeURIComponent(PAYMENT_CONFIG.upiPayeeName)}` +
                `&am=${validAmount}&cu=INR` +
                `&tn=${encodeURIComponent(PAYMENT_CONFIG.upiNote)}`;

            upiPayBtn.href = upiUri;
            upiPayBtn.innerHTML = `Pay ₹${validAmount} via UPI App <span class="arrow-circle arrow-circle-lime">↗</span>`;
            upiQrImg.src =
                PAYMENT_CONFIG.upiQrImage ||
                `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
        };

        upiQrImg.addEventListener('error', () => {
            const note = document.getElementById('upi-qr-note');
            if (note) note.textContent = 'QR preview unavailable — copy the UPI ID above to pay.';
        });

        upiAmountBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                upiAmountBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (upiCustomInput) upiCustomInput.value = '';
                updateUpi(Number(btn.getAttribute('data-upi-amount')));
            });
        });

        if (upiCustomInput) {
            upiCustomInput.addEventListener('input', () => {
                const val = Number(upiCustomInput.value);
                if (val > 0) {
                    upiAmountBtns.forEach(b => b.classList.remove('active'));
                    updateUpi(val);
                }
            });
        }

        updateUpi(selectedAmount);
    }
})();
