import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    sendEmailVerification,
    onAuthStateChanged,
    signOut,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';

const firebaseConfig = {
    apiKey: 'AIzaSyCUjwUaVn1DP0e75hs5CMMs9iyKzQQXNB0',
    authDomain: 'welllearn.firebaseapp.com',
    projectId: 'welllearn',
    storageBucket: 'welllearn.firebasestorage.app',
    messagingSenderId: '366521274115',
    appId: '1:366521274115:web:086c047c93dfefabc22336',
    measurementId: 'G-P7SWH0SW3F',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

let mode = 'login';
let busy = false;

const tabLogin = document.getElementById('tab-login');
const tabSignup = document.getElementById('tab-signup');
const submitBtn = document.getElementById('submit-btn');
const googleBtn = document.getElementById('google-btn');
const forgotBtn = document.getElementById('forgot-btn');
const forgotRow = document.getElementById('forgot-row');
const authForm = document.getElementById('auth-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const msgEl = document.getElementById('msg');
const verifyBanner = document.getElementById('verify-banner');

function isSafeHttpsUrl(value) {
    if (typeof value !== 'string' || !value) return false;
    try {
        return new URL(value).protocol === 'https:';
    } catch {
        return false;
    }
}

function showMsg(text, type = 'error') {
    msgEl.textContent = text;
    msgEl.className = 'msg ' + type;
}

function formatAuthError(err) {
    const code = err && typeof err.code === 'string' ? err.code : '';
    const map = {
        'auth/invalid-credential': 'Invalid email or password.',
        'auth/wrong-password': 'Invalid email or password.',
        'auth/user-not-found': 'No account found with that email.',
        'auth/email-already-in-use': 'An account already exists with this email.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
        'auth/popup-closed-by-user': 'Google sign-in popup was closed before completing.',
        'auth/network-request-failed': 'Network error. Check your connection and retry.',
    };
    if (map[code]) return map[code];
    return (err && err.message ? err.message : 'Authentication failed.').replace('Firebase: ', '');
}

function setBusy(state, label) {
    busy = state;
    submitBtn.disabled = state;
    googleBtn.disabled = state;
    forgotBtn.disabled = state;
    submitBtn.textContent = label || (mode === 'login' ? 'Log In' : 'Create Account');
}

tabLogin.addEventListener('click', () => {
    mode = 'login';
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
    submitBtn.textContent = 'Log In';
    passwordInput.setAttribute('autocomplete', 'current-password');
    forgotRow.style.display = 'block';
    msgEl.className = 'msg';
});

tabSignup.addEventListener('click', () => {
    mode = 'signup';
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
    submitBtn.textContent = 'Create Account';
    passwordInput.setAttribute('autocomplete', 'new-password');
    forgotRow.style.display = 'none';
    msgEl.className = 'msg';
});

googleBtn.addEventListener('click', async () => {
    if (busy) return;
    setBusy(true, 'Connecting…');
    try {
        await signInWithPopup(auth, googleProvider);
    } catch (err) {
        showMsg(formatAuthError(err));
    } finally {
        setBusy(false);
    }
});

authForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    setBusy(true, mode === 'login' ? 'Logging in…' : 'Creating account…');
    try {
        if (mode === 'login') {
            await signInWithEmailAndPassword(auth, email, password);
        } else {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            sendEmailVerification(cred.user).catch(() => {});
            showMsg('Account created! Verification email sent.', 'ok');
        }
    } catch (err) {
        showMsg(formatAuthError(err));
    } finally {
        setBusy(false);
    }
});

forgotBtn.addEventListener('click', async () => {
    if (busy) return;
    const email = emailInput.value.trim();
    if (!email) return showMsg('Enter your email above first.');
    setBusy(true, 'Sending…');
    try {
        await sendPasswordResetEmail(auth, email);
        showMsg('If an account exists for that email, a password reset link has been sent.', 'ok');
    } catch (err) {
        showMsg(formatAuthError(err));
    } finally {
        setBusy(false);
    }
});

document.getElementById('go-home-btn').addEventListener('click', () => {
    window.location.href = 'index.html';
});

document.getElementById('logout-btn').addEventListener('click', () => signOut(auth));

onAuthStateChanged(auth, user => {
    const authView = document.getElementById('auth-view');
    const profileView = document.getElementById('profile-view');
    const photo = document.getElementById('user-photo');
    if (user) {
        const safePhoto = isSafeHttpsUrl(user.photoURL) ? user.photoURL : '';
        try {
            localStorage.setItem(
                'welllearn_user',
                JSON.stringify({
                    displayName: user.displayName || '',
                    email: user.email || '',
                    photoURL: safePhoto,
                }),
            );
        } catch {
            // Ignore storage quota errors
        }
        authView.style.display = 'none';
        profileView.style.display = 'block';
        document.getElementById('user-name').textContent = user.displayName || 'Welcome!';
        document.getElementById('user-email').textContent = user.email || '';
        if (verifyBanner) {
            verifyBanner.style.display = user.email && !user.emailVerified ? 'block' : 'none';
        }
        if (safePhoto) {
            photo.src = safePhoto;
            photo.style.display = 'inline-block';
        } else {
            photo.removeAttribute('src');
            photo.style.display = 'none';
        }
    } else {
        try {
            localStorage.removeItem('welllearn_user');
        } catch {
            // Ignore storage errors
        }
        photo.removeAttribute('src');
        photo.style.display = 'none';
        if (verifyBanner) verifyBanner.style.display = 'none';
        authView.style.display = 'block';
        profileView.style.display = 'none';
    }
});
