(() => {
    // 1. Mobile Drawer Toggle (+ auto-close on link tap, outside tap, or Escape)
    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const setDrawerOpen = open => {
        if (!menuBtn || !drawer) return;
        drawer.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.textContent = open ? '×' : '☰';
    };
    if (menuBtn && drawer) {
        menuBtn.addEventListener('click', e => {
            e.stopPropagation();
            setDrawerOpen(!drawer.classList.contains('open'));
        });
        drawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setDrawerOpen(false));
        });
        document.addEventListener('click', e => {
            if (drawer.classList.contains('open') && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
                setDrawerOpen(false);
            }
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && drawer.classList.contains('open')) {
                setDrawerOpen(false);
            }
        });
    }

    // 1b. Mobile Bottom Quick-Nav Dock (App-Style SVG Icons for Phones)
    const pageFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const isHomePage = pageFile === '' || pageFile === 'index.html';
    const bottomNav = document.createElement('nav');
    bottomNav.className = 'mobile-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Mobile quick navigation');
    const navIcons = {
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
        demos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
        download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
        account: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    };
    const navItems = [
        { href: 'index.html', icon: navIcons.home, label: 'Home', key: 'home', active: isHomePage && !window.location.hash },
        { href: isHomePage ? '#work' : 'index.html#work', icon: navIcons.demos, label: 'Demos', key: 'demos', active: window.location.hash === '#work' },
        { href: isHomePage ? '#support' : 'index.html#support', icon: navIcons.coffee, label: 'Coffee', key: 'coffee', active: window.location.hash === '#support' },
        { href: 'download.html', icon: navIcons.download, label: 'Get App', key: 'download', active: pageFile === 'download.html', cta: true },
        { href: 'login.html', icon: navIcons.account, label: 'Account', key: 'account', active: pageFile === 'login.html' },
    ];
    navItems.forEach(item => {
        const a = document.createElement('a');
        a.href = item.href;
        a.className = 'mbn-item' + (item.active ? ' active' : '') + (item.cta ? ' mbn-cta' : '');
        a.setAttribute('data-mbn-key', item.key);
        const iconSpan = document.createElement('span');
        iconSpan.className = 'mbn-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.innerHTML = item.icon;
        const labelSpan = document.createElement('span');
        labelSpan.textContent = item.label;
        a.appendChild(iconSpan);
        a.appendChild(labelSpan);
        bottomNav.appendChild(a);
    });
    document.body.appendChild(bottomNav);
    const mbnAccountLink = bottomNav.querySelector('[data-mbn-key="account"]');
    const setBottomNavActive = key => {
        bottomNav.querySelectorAll('.mbn-item').forEach(el => {
            if (!el.classList.contains('mbn-cta')) {
                el.classList.toggle('active', el.getAttribute('data-mbn-key') === key);
            }
        });
    };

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

        const isSafeHttpsUrl = value => {
            if (typeof value !== 'string' || !value) return false;
            try {
                return new URL(value).protocol === 'https:';
            } catch {
                return false;
            }
        };

        const makeAvatarVisual = (user, label) => {
            if (isSafeHttpsUrl(user.photoURL)) {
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

        const syncBottomNavAccount = user => {
            if (!mbnAccountLink) return;
            const iconSlot = mbnAccountLink.querySelector('.mbn-icon');
            const labelSlot = mbnAccountLink.querySelector('span:last-child');
            if (!iconSlot || !labelSlot) return;
            iconSlot.innerHTML = '';
            if (!user) {
                iconSlot.innerHTML = navIcons.account;
                labelSlot.textContent = 'Login';
                return;
            }
            const label = user.displayName || user.email || 'Account';
            labelSlot.textContent = 'Account';
            const makeMbnInitial = () => {
                const badge = document.createElement('span');
                badge.className = 'mbn-initial';
                badge.textContent = (label || 'U').trim().charAt(0).toUpperCase() || 'U';
                return badge;
            };
            if (isSafeHttpsUrl(user.photoURL)) {
                const img = document.createElement('img');
                img.className = 'mbn-avatar';
                img.src = user.photoURL;
                img.alt = label;
                img.referrerPolicy = 'no-referrer';
                img.addEventListener('error', () => img.replaceWith(makeMbnInitial()));
                iconSlot.appendChild(img);
            } else {
                iconSlot.appendChild(makeMbnInitial());
            }
        };

        const renderAuthLinks = user => {
            syncBottomNavAccount(user);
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

    // 8. Direct Release Binary Links (Windows .exe & macOS .dmg)
    const downloadBtns = document.querySelectorAll('[data-download-os]');
    if (downloadBtns.length > 0) {
        (async () => {
            try {
                const res = await fetch('https://api.github.com/repos/userhemanth/WellLearn/releases/latest');
                if (!res.ok) return;
                const release = await res.json();
                const assets = Array.isArray(release.assets) ? release.assets : [];

                const winAsset = assets.find(a => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.exe'));
                const macAsset = assets.find(a => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.dmg'));

                if (winAsset && winAsset.browser_download_url) {
                    document.querySelectorAll('[data-download-os="win"]').forEach(btn => {
                        btn.href = winAsset.browser_download_url;
                        btn.removeAttribute('target');
                        btn.removeAttribute('rel');
                    });
                }

                if (macAsset && macAsset.browser_download_url) {
                    document.querySelectorAll('[data-download-os="mac"]').forEach(btn => {
                        btn.href = macAsset.browser_download_url;
                        btn.removeAttribute('target');
                        btn.removeAttribute('rel');
                        btn.textContent = '↓ macOS Installer (.dmg)';
                    });
                }
            } catch {
                // Keep static fallback URLs if GitHub API is unreachable
            }
        })();
    }

    // 9. Active Navbar Pill Tracking (Home & In-Page Sections)
    const homeNavLink = document.querySelector('.nav-links a[href="index.html"]');
    const sectionNavLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (homeNavLink && sectionNavLinks.length > 0) {
        const sectionTargets = sectionNavLinks
            .map(link => {
                const id = link.getAttribute('href').slice(1);
                const el = document.getElementById(id);
                return el ? { link, el } : null;
            })
            .filter(Boolean);

        const setActiveNav = activeLink => {
            homeNavLink.classList.remove('active');
            sectionNavLinks.forEach(l => l.classList.remove('active'));
            if (activeLink) activeLink.classList.add('active');
            const href = activeLink ? activeLink.getAttribute('href') : '';
            if (href === '#support') setBottomNavActive('coffee');
            else if (href === '#work') setBottomNavActive('demos');
            else if (isHomePage) setBottomNavActive('home');
        };

        let manualLockUntil = 0;
        let rafPending = false;

        const syncActiveFromScroll = () => {
            rafPending = false;
            if (Date.now() < manualLockUntil) return;

            if (window.scrollY < 220) {
                setActiveNav(homeNavLink);
                return;
            }

            let current = homeNavLink;
            for (const item of sectionTargets) {
                if (item.el.getBoundingClientRect().top <= 160) {
                    current = item.link;
                }
            }

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && sectionTargets.length > 0) {
                current = sectionTargets[sectionTargets.length - 1].link;
            }

            setActiveNav(current);
        };

        homeNavLink.addEventListener('click', () => {
            manualLockUntil = Date.now() + 700;
            setActiveNav(homeNavLink);
        });

        sectionNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                manualLockUntil = Date.now() + 700;
                setActiveNav(link);
            });
        });

        window.addEventListener(
            'scroll',
            () => {
                if (!rafPending) {
                    rafPending = true;
                    requestAnimationFrame(syncActiveFromScroll);
                }
            },
            { passive: true },
        );

        if (window.location.hash) {
            const matched = sectionNavLinks.find(l => l.getAttribute('href') === window.location.hash);
            if (matched) setActiveNav(matched);
        } else {
            syncActiveFromScroll();
        }
    }
})();
