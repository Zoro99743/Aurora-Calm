// ============================================
// AURORA MEDITATION WEB APP - JAVASCRIPT
// ============================================

// ============================================
// GLOBAL STATE & CONFIGURATION
// ============================================
const APP_STATE = {
    currentUser: null,
    currentScreen: 'intro',
    currentSection: 'home',
    isAuthenticated: false,
    loadingTexts: [
        "Calming your mind...",
        "Preparing your space...",
        "Awakening serenity...",
        "Finding inner peace...",
        "Creating harmony..."
    ],
    currentLoadingIndex: 0
};

// Meditation Quotes Database
const MEDITATION_QUOTES = [
    { text: "Peace comes from within. Do not seek it without.", author: "Buddha" },
    { text: "The mind is everything. What you think you become.", author: "Buddha" },
    { text: "Meditation is the tongue of the soul and the language of our spirit.", author: "Jeremy Taylor" },
    { text: "In the midst of movement and chaos, keep stillness inside of you.", author: "Deepak Chopra" },
    { text: "Quiet the mind, and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
    { text: "Meditation is not evasion; it is a serene encounter with reality.", author: "Thich Nhat Hanh" },
    { text: "The thing about meditation is you become more and more you.", author: "David Lynch" },
    { text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
    { text: "Meditation brings wisdom; lack of meditation leaves ignorance.", author: "Buddha" },
    { text: "Your goal is not to battle with the mind, but to witness the mind.", author: "Swami Muktananda" },
    { text: "Meditation is the dissolution of thoughts in eternal awareness.", author: "Sivananda" },
    { text: "The soul always knows what to do to heal itself. The challenge is to silence the mind.", author: "Caroline Myss" },
    { text: "Meditation is the ultimate mobile device; you can use it anywhere, anytime, unobtrusively.", author: "Sharon Salzberg" },
    { text: "Paradise is not a place; it's a state of consciousness.", author: "Sri Chinmoy" },
    { text: "Meditation is the journey from sound to silence, from movement to stillness.", author: "Ravi Shankar" }
];

// Rewards Database
const REWARDS_DATABASE = {
    music: [
        { id: 'ocean', name: 'Ocean Sounds', unlockDay: 3 },
        { id: 'rain', name: 'Rain Forest', unlockDay: 7 },
        { id: 'birds', name: 'Morning Birds', unlockDay: 14 },
        { id: 'tibetan', name: 'Tibetan Bowls', unlockDay: 21 }
    ],
    themes: [
        { id: 'aurora', name: 'Aurora Default', unlockDay: 1 },
        { id: 'sunset', name: 'Sunset Glow', unlockDay: 10 },
        { id: 'forest', name: 'Forest Green', unlockDay: 20 },
        { id: 'cosmic', name: 'Cosmic Purple', unlockDay: 30 }
    ],
    avatars: [
        { id: 'default', name: 'Default Avatar', unlockDay: 1 },
        { id: 'lotus', name: 'Lotus Bloom', unlockDay: 5 },
        { id: 'zen', name: 'Zen Master', unlockDay: 15 },
        { id: 'cosmic', name: 'Cosmic Being', unlockDay: 25 }
    ]
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🧘 Aurora Meditation App Initializing...');

    // Initialize particles
    initializeParticles('intro-particles', 30);

    // Start intro sequence
    startIntroSequence();

    // Setup event listeners
    setupEventListeners();

    // Check for existing session
    checkExistingSession();
});

// ============================================
// INTRO SCREEN LOGIC
// ============================================
function startIntroSequence() {
    const introScreen = document.getElementById('intro-screen');
    const loadingText = document.getElementById('loading-text');

    // Rotate loading texts
    const rotateLoadingText = setInterval(() => {
        APP_STATE.currentLoadingIndex = (APP_STATE.currentLoadingIndex + 1) % APP_STATE.loadingTexts.length;
        loadingText.textContent = APP_STATE.loadingTexts[APP_STATE.currentLoadingIndex];
        loadingText.style.animation = 'none';
        setTimeout(() => {
            loadingText.style.animation = 'textPulse 2s ease-in-out infinite';
        }, 10);
    }, 2000);

    // Transition to auth screen after 5 seconds
    setTimeout(() => {
        clearInterval(rotateLoadingText);
        transitionToAuthScreen();
    }, 5000);
}

function transitionToAuthScreen() {
    const introScreen = document.getElementById('intro-screen');
    const authScreen = document.getElementById('auth-screen');

    // Fade out intro
    introScreen.style.opacity = '0';

    setTimeout(() => {
        introScreen.classList.remove('active');
        authScreen.classList.add('active');

        // Initialize auth particles
        initializeParticles('auth-particles', 20);

        setTimeout(() => {
            authScreen.style.opacity = '1';
        }, 100);
    }, 1000);
}

// ============================================
// PARTICLES SYSTEM
// ============================================
function initializeParticles(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Clear existing particles
    container.innerHTML = '';

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random position
        particle.style.left = Math.random() * 100 + '%';

        // Random delay
        particle.style.animationDelay = Math.random() * 15 + 's';

        // Random duration
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';

        container.appendChild(particle);
    }
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================
function setupEventListeners() {
    // Auth tab switching
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', handleTabSwitch);
    });

    // Gmail buttons
    document.getElementById('gmail-login-btn')?.addEventListener('click', handleGmailAuth);
    document.getElementById('gmail-signup-btn')?.addEventListener('click', handleGmailAuth);

    // Form submissions
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('signup-form')?.addEventListener('submit', handleSignup);

    // Real-time validation
    setupRealtimeValidation();

    // Password toggle
    document.querySelectorAll('.toggle-password').forEach(toggle => {
        toggle.addEventListener('click', handlePasswordToggle);
    });

    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Modal close buttons
    document.getElementById('close-quote')?.addEventListener('click', () => closeModal('quote-modal'));
    document.getElementById('close-reward')?.addEventListener('click', () => closeModal('reward-modal'));

    // Claim reward button
    document.getElementById('claim-reward')?.addEventListener('click', handleClaimReward);

    // Avatar selection
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.addEventListener('click', handleAvatarChange);
    });

    // Meditation cards
    document.querySelectorAll('.meditation-card').forEach(card => {
        card.addEventListener('click', handleMeditationStart);
    });

    // Session items
    document.querySelectorAll('.session-item').forEach(item => {
        item.addEventListener('click', handleMeditationStart);
    });

    // Logout
    document.getElementById('logout-btn')?.addEventListener('click', handleLogout);

    // Settings toggles
    document.getElementById('theme-select')?.addEventListener('change', handleThemeChange);
}

// ============================================
// AUTHENTICATION LOGIC
// ============================================
function handleTabSwitch(e) {
    const targetTab = e.target.dataset.tab;

    // Update tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    e.target.classList.add('active');

    // Update forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById(`${targetTab}-form`).classList.add('active');
}

function handleGmailAuth() {
    // In production, integrate with Google OAuth
    showPopup('This feature requires Google OAuth integration. For demo, use email/password.', 'error');

    // Demo: Auto-fill with test credentials
    setTimeout(() => {
        showPopup('Demo mode: Use any email and password to continue', 'success');
    }, 2000);
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Validate
    if (!validateEmail(email)) {
        showError('login-email-error', 'This Gmail ID is not valid. Please enter a correct email address.');
        return;
    }

    if (!password) {
        showError('login-password-error', 'Password is required.');
        return;
    }

    // Simulate login
    const user = {
        email: email,
        username: email.split('@')[0],
        avatar: '🧘',
        credits: 100,
        streak: 1,
        totalMinutes: 0,
        totalSessions: 0,
        badges: 0,
        lastLogin: new Date().toISOString(),
        rewards: {
            music: ['ocean'],
            themes: ['aurora'],
            avatars: ['default']
        }
    };

    saveUser(user);
    loginSuccess(user);
}

function handleSignup(e) {
    e.preventDefault();

    const email = document.getElementById('signup-email').value;
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;

    // Validate all fields
    let isValid = true;

    if (!validateEmail(email)) {
        showError('signup-email-error', 'This Gmail ID is not valid. Please enter a correct email address.');
        isValid = false;
    }

    if (!validateUsername(username)) {
        showError('signup-username-error', 'Only lowercase letters allowed. No spaces, numbers, or symbols.');
        isValid = false;
    }

    const passwordStrength = checkPasswordStrength(password);
    if (passwordStrength === 'weak') {
        showError('signup-password-error', 'Password is not strong enough. Use uppercase letters, numbers, and special characters.');
        isValid = false;
    }

    if (!isValid) return;

    // Create new user
    const user = {
        email: email,
        username: username,
        avatar: '🧘',
        credits: 50, // Welcome bonus
        streak: 1,
        totalMinutes: 0,
        totalSessions: 0,
        badges: 0,
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        rewards: {
            music: [],
            themes: ['aurora'],
            avatars: ['default']
        }
    };

    saveUser(user);
    loginSuccess(user);
}

function loginSuccess(user) {
    APP_STATE.currentUser = user;
    APP_STATE.isAuthenticated = true;

    // Transition to dashboard
    const authScreen = document.getElementById('auth-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');

    authScreen.style.opacity = '0';

    setTimeout(() => {
        authScreen.classList.remove('active');
        dashboardScreen.classList.add('active');

        // Initialize dashboard
        initializeDashboard(user);
        initializeParticles('dashboard-particles', 25);

        setTimeout(() => {
            dashboardScreen.style.opacity = '1';

            // Show daily reward modal
            setTimeout(() => {
                showDailyReward(user);
            }, 1000);

            // Show daily quote after reward
            setTimeout(() => {
                showDailyQuote();
            }, 3000);
        }, 100);
    }, 800);
}

// ============================================
// VALIDATION LOGIC
// ============================================
function setupRealtimeValidation() {
    // Email validation
    const loginEmail = document.getElementById('login-email');
    const signupEmail = document.getElementById('signup-email');

    loginEmail?.addEventListener('input', (e) => {
        validateEmailField(e.target, 'login-email-valid', 'login-email-error');
    });

    signupEmail?.addEventListener('input', (e) => {
        validateEmailField(e.target, 'signup-email-valid', 'signup-email-error');
    });

    // Username validation
    const signupUsername = document.getElementById('signup-username');
    signupUsername?.addEventListener('input', (e) => {
        validateUsernameField(e.target);
    });

    // Password strength
    const signupPassword = document.getElementById('signup-password');
    signupPassword?.addEventListener('input', (e) => {
        validatePasswordField(e.target);
    });
}

function validateEmailField(input, validIconId, errorId) {
    const email = input.value;
    const validIcon = document.getElementById(validIconId);
    const errorMsg = document.getElementById(errorId);

    if (validateEmail(email)) {
        validIcon.classList.add('show');
        errorMsg.classList.remove('show');
        input.style.borderColor = 'var(--aurora-violet)';
    } else if (email.length > 0) {
        validIcon.classList.remove('show');
        errorMsg.textContent = 'Please enter a valid Gmail address (@gmail.com)';
        errorMsg.classList.add('show');
        input.style.borderColor = '#ef4444';
    } else {
        validIcon.classList.remove('show');
        errorMsg.classList.remove('show');
        input.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    }
}

function validateUsernameField(input) {
    const username = input.value;
    const validIcon = document.getElementById('signup-username-valid');
    const errorMsg = document.getElementById('signup-username-error');

    if (validateUsername(username)) {
        validIcon.classList.add('show');
        errorMsg.classList.remove('show');
        input.style.borderColor = 'var(--aurora-violet)';
    } else if (username.length > 0) {
        validIcon.classList.remove('show');
        errorMsg.textContent = 'Only lowercase letters allowed. No spaces, numbers, or symbols.';
        errorMsg.classList.add('show');
        input.style.borderColor = '#ef4444';
    } else {
        validIcon.classList.remove('show');
        errorMsg.classList.remove('show');
        input.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    }
}

function validatePasswordField(input) {
    const password = input.value;
    const strengthContainer = document.getElementById('password-strength');
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');
    const submitBtn = document.getElementById('signup-submit');

    if (password.length === 0) {
        strengthContainer.classList.remove('show');
        submitBtn.disabled = true;
        return;
    }

    strengthContainer.classList.add('show');
    const strength = checkPasswordStrength(password);

    // Update UI
    strengthFill.className = 'strength-fill ' + strength;
    strengthText.className = 'strength-text ' + strength;

    if (strength === 'weak') {
        strengthText.textContent = '❌ Weak - Add uppercase, numbers, and special characters';
        submitBtn.disabled = true;
    } else if (strength === 'medium') {
        strengthText.textContent = '⚠️ Medium - Almost there!';
        submitBtn.disabled = true;
    } else {
        strengthText.textContent = '✅ Strong - Great password!';
        submitBtn.disabled = false;
    }
}

function validateEmail(email) {
    // Require Gmail addresses specifically
    const re = /^[^\s@]+@gmail\.com$/i;
    return re.test(email);
}

function validateUsername(username) {
    const re = /^[a-z]+$/;
    return re.test(username);
}

function checkPasswordStrength(password) {
    if (password.length < 8 || password.length > 58) return 'weak';

    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const score = [hasUppercase, hasNumber, hasSpecial].filter(Boolean).length;

    if (score === 3) return 'strong';
    if (score === 2) return 'medium';
    return 'weak';
}

function handlePasswordToggle(e) {
    const targetId = e.target.dataset.target;
    const input = document.getElementById(targetId);
    const icon = e.target;

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');

        setTimeout(() => {
            errorElement.classList.remove('show');
        }, 5000);
    }
}

// ============================================
// DASHBOARD INITIALIZATION
// ============================================
function initializeDashboard(user) {
    // Update user info
    document.getElementById('user-name').textContent = user.username;
    document.getElementById('user-credits').textContent = user.credits;
    document.getElementById('nav-avatar').innerHTML = `<span>${user.avatar}</span>`;

    // Update stats
    document.getElementById('streak-count').textContent = user.streak;
    document.getElementById('total-minutes').textContent = user.totalMinutes;
    document.getElementById('total-sessions').textContent = user.totalSessions;
    document.getElementById('badges-earned').textContent = user.badges;

    // Update profile
    document.getElementById('profile-name').textContent = user.username;
    document.getElementById('profile-email').textContent = user.email;
    const musicContainer = document.getElementById('music-rewards');
    const themeContainer = document.getElementById('theme-rewards');
    const avatarContainer = document.getElementById('avatar-rewards');

    // Clear existing
    musicContainer.innerHTML = '';
    themeContainer.innerHTML = '';
    avatarContainer.innerHTML = '';

    // Load music rewards
    REWARDS_DATABASE.music.forEach(reward => {
        const isUnlocked = user.rewards.music.includes(reward.id);
        const item = createRewardItem(reward.name, isUnlocked);
        musicContainer.appendChild(item);
    });

    // Load theme rewards
    REWARDS_DATABASE.themes.forEach(reward => {
        const isUnlocked = user.rewards.themes.includes(reward.id);
        const item = createRewardItem(reward.name, isUnlocked);
        themeContainer.appendChild(item);
    });

    // Load avatar rewards
    REWARDS_DATABASE.avatars.forEach(reward => {
        const isUnlocked = user.rewards.avatars.includes(reward.id);
        const item = createRewardItem(reward.name, isUnlocked);
        avatarContainer.appendChild(item);
    });
}

function createRewardItem(name, unlocked) {
    const div = document.createElement('div');
    div.className = `reward-item ${unlocked ? 'unlocked' : 'locked'}`;
    div.innerHTML = `
        <span>${name}</span>
        <i class="fas fa-${unlocked ? 'check' : 'lock'}"></i>
    `;
    return div;
}

// ============================================
// DAILY REWARD SYSTEM
// ============================================
function showDailyReward(user) {
    const modal = document.getElementById('reward-modal');
    const dayElement = document.getElementById('reward-day');
    const earnedElement = document.getElementById('reward-earned');

    // Calculate streak
    const lastLogin = new Date(user.lastLogin);
    const now = new Date();
    const daysDiff = Math.floor((now - lastLogin) / (1000 * 60 * 60 * 24));

    let currentStreak = user.streak;
    if (daysDiff === 1) {
        currentStreak++;
    } else if (daysDiff > 1) {
        currentStreak = 1;
    }

    // Calculate rewards
    const baseCredits = 10;
    const bonusCredits = currentStreak * 5;
    const totalCredits = baseCredits + bonusCredits;

    // Update UI
    dayElement.textContent = currentStreak;
    earnedElement.innerHTML = `
        <div class="reward-item-earned">
            <i class="fas fa-star"></i>
            <span>+${totalCredits} Serenity Credits</span>
        </div>
    `;

    // Update streak tracker
    updateStreakTracker(currentStreak);

    // Update user
    user.streak = currentStreak;
    user.credits += totalCredits;
    user.lastLogin = now.toISOString();
    saveUser(user);

    // Update display
    document.getElementById('user-credits').textContent = user.credits;
    document.getElementById('streak-count').textContent = user.streak;

    // Show modal
    showModal('reward-modal');
}

function updateStreakTracker(currentStreak) {
    const streakDays = document.querySelectorAll('.streak-day');
    streakDays.forEach((day, index) => {
        if (index < currentStreak) {
            day.classList.add('active');
        } else {
            day.classList.remove('active');
        }
    });
}

function handleClaimReward() {
    closeModal('reward-modal');
    showPopup('Reward claimed successfully! 🎉', 'success');
}

// ============================================
// DAILY QUOTE SYSTEM
// ============================================
function showDailyQuote() {
    const modal = document.getElementById('quote-modal');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');

    // Get random quote
    const quote = MEDITATION_QUOTES[Math.floor(Math.random() * MEDITATION_QUOTES.length)];

    quoteText.textContent = `"${quote.text}"`;
    quoteAuthor.textContent = `— ${quote.author}`;

    showModal('quote-modal');
}

// ============================================
// NAVIGATION
// ============================================
function handleNavigation(e) {
    e.preventDefault();
    const section = e.target.closest('.nav-link').dataset.section;

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    e.target.closest('.nav-link').classList.add('active');

    // Update sections
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');

    APP_STATE.currentSection = section;
}

// ============================================
// AVATAR SYSTEM
// ============================================
function handleAvatarChange(e) {
    const avatar = e.target.dataset.avatar;

    // Update active state
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.classList.remove('active');
    });
    e.target.classList.add('active');

    // Update user avatar
    if (APP_STATE.currentUser) {
        APP_STATE.currentUser.avatar = avatar;
        saveUser(APP_STATE.currentUser);

        // Update all avatar displays
        document.getElementById('nav-avatar').innerHTML = `<span>${avatar}</span>`;
        document.getElementById('profile-avatar').innerHTML = `<span>${avatar}</span>`;

        showPopup('Avatar updated! ✨', 'success');
    }
}

// ============================================
// MEDITATION SESSION
// ============================================
function handleMeditationStart(e) {
    const card = e.target.closest('.meditation-card') || e.target.closest('.session-item');
    const duration = parseInt(card.dataset.duration);

    if (!duration) return;

    // In production, this would start a meditation session
    showPopup(`Starting ${duration} minute meditation session... 🧘`, 'success');

    // Simulate session completion
    setTimeout(() => {
        completeMeditationSession(duration);
    }, 3000); // Demo: 3 seconds instead of actual duration
}

function completeMeditationSession(duration) {
    if (!APP_STATE.currentUser) return;

    const user = APP_STATE.currentUser;

    // Update stats
    user.totalSessions++;
    user.totalMinutes += duration;
    user.credits += 5; // 5 credits per session

    // Save and update UI
    saveUser(user);
    initializeDashboard(user);

    showPopup(`Session complete! +5 credits earned 🎉`, 'success');
}

// ============================================
// SETTINGS
// ============================================
function handleThemeChange(e) {
    const theme = e.target.value;

    // Apply theme to body
    if (theme === 'aurora') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', theme);
    }

    // Save theme preference
    if (APP_STATE.currentUser) {
        APP_STATE.currentUser.theme = theme;
        saveUser(APP_STATE.currentUser);
    }

    // Get theme name for display
    const themeNames = {
        'aurora': 'Aurora Dark',
        'soft-sky': 'Soft Sky',
        'morning-mist': 'Morning Mist',
        'calm-lavender': 'Calm Lavender',
        'mint-breeze': 'Mint Breeze',
        'peach-glow': 'Peach Glow',
        'sand-serenity': 'Sand Serenity'
    };

    showPopup(`Theme changed to ${themeNames[theme]}! 🎨`, 'success');
}


function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('auroraUser');
        APP_STATE.currentUser = null;
        APP_STATE.isAuthenticated = false;

        // Reload page
        window.location.reload();
    }
}

// ============================================
// MODAL UTILITIES
// ============================================
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// ============================================
// POPUP UTILITIES
// ============================================
function showPopup(message, type = 'success') {
    const popup = document.getElementById(`${type}-popup`);
    const messageElement = document.getElementById(`${type}-message`);

    if (popup && messageElement) {
        messageElement.textContent = message;
        popup.classList.add('active');

        setTimeout(() => {
            popup.classList.remove('active');
        }, 3000);
    }
}

// ============================================
// LOCAL STORAGE
// ============================================
function saveUser(user) {
    localStorage.setItem('auroraUser', JSON.stringify(user));
    APP_STATE.currentUser = user;
}

function loadUser() {
    const userData = localStorage.getItem('auroraUser');
    return userData ? JSON.parse(userData) : null;
}

function checkExistingSession() {
    const user = loadUser();
    if (user) {
        // Auto-login
        setTimeout(() => {
            loginSuccess(user);
        }, 5500); // After intro
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function calculateLevel(sessions) {
    return Math.floor(sessions / 10) + 1;
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🧘 Aurora Meditation App', 'font-size: 24px; font-weight: bold; color: #7c3aed;');
console.log('%cWelcome to your journey of inner peace', 'font-size: 14px; color: #14b8a6;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #7c3aed;');
