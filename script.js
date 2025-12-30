// Wedding data
const weddingData = {
    weddingDate: '2025-12-15T18:00:00',
    couple: {
        bride: {
            nameEn: 'Mir Sadia Afrin Chowdhury',
            nameBn: 'মীর সাদিয়া আফরিন চৌধুরী মিম'
        },
        groom: {
            nameEn: 'Md Tanvir Ahsan Rifat',
            nameBn: 'মোঃ তানভীর আহসান রিফাত'
        }
    }
};

// Current language
let currentLanguage = 'en';
let isMusicPlaying = false;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCountdown();
    initializePetals();
    initializeLanguageToggle();
    initializeMusicControl();
    
    // Try to auto-play music
    const audio = document.getElementById('background-music');
    audio.play().then(() => {
        isMusicPlaying = true;
        updateMusicIcon();
    }).catch(() => {
        isMusicPlaying = false;
        updateMusicIcon();
    });
});

// Countdown Timer
function initializeCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const wedding = new Date(weddingData.weddingDate).getTime();
    const now = new Date().getTime();
    const difference = wedding - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
}

// Falling Petals
function initializePetals() {
    const container = document.getElementById('petals-container');
    const petalColors = [
        'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 50%, #808080 100%)',
        'linear-gradient(135deg, #4169E1 0%, #1e4d99 50%, #002366 100%)',
        'linear-gradient(135deg, #E8E8E8 0%, #D3D3D3 50%, #C0C0C0 100%)',
        'linear-gradient(135deg, #87CEEB 0%, #6495ED 50%, #4169E1 100%)',
        'linear-gradient(135deg, #F5F5F5 0%, #E8E8E8 50%, #D3D3D3 100%)'
    ];

    for (let i = 0; i < 30; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.animationDuration = `${12 + Math.random() * 8}s`;
        petal.style.animationDelay = `${Math.random() * 10}s`;
        petal.style.width = `${10 + Math.random() * 6}px`;
        petal.style.height = `${10 + Math.random() * 6}px`;
        petal.style.background = petalColors[i % petalColors.length];
        container.appendChild(petal);
    }
}

// Language Toggle
function initializeLanguageToggle() {
    const langBtn = document.getElementById('language-btn');
    langBtn.addEventListener('click', toggleLanguage);
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'bn' : 'en';
    updateLanguage();
}

function updateLanguage() {
    const langText = document.getElementById('lang-text');
    langText.textContent = currentLanguage === 'en' ? 'বাংলা' : 'English';

    // Update all elements with data attributes
    const elements = document.querySelectorAll('[data-en][data-bn]');
    elements.forEach(element => {
        const text = currentLanguage === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-bn');
        element.textContent = text;
    });

    // Update names
    if (currentLanguage === 'bn') {
        document.getElementById('bride-name').textContent = weddingData.couple.bride.nameBn;
        document.getElementById('groom-name').textContent = weddingData.couple.groom.nameBn;
        document.getElementById('bride-profile-name').textContent = weddingData.couple.bride.nameBn;
        document.getElementById('groom-profile-name').textContent = weddingData.couple.groom.nameBn;
        document.getElementById('footer-names').textContent = `${weddingData.couple.bride.nameBn} ও ${weddingData.couple.groom.nameBn}`;
        document.getElementById('footer-date').textContent = '১৫ ডিসেম্বর, ২০২৫';
        document.getElementById('wedding-date-text').textContent = 'সোমবার, ১৫ ডিসেম্বর, ২০২৫';
    } else {
        document.getElementById('bride-name').textContent = weddingData.couple.bride.nameEn;
        document.getElementById('groom-name').textContent = weddingData.couple.groom.nameEn;
        document.getElementById('bride-profile-name').textContent = weddingData.couple.bride.nameEn;
        document.getElementById('groom-profile-name').textContent = weddingData.couple.groom.nameEn;
        document.getElementById('footer-names').textContent = `${weddingData.couple.bride.nameEn} & ${weddingData.couple.groom.nameEn}`;
        document.getElementById('footer-date').textContent = 'December 15, 2025';
        document.getElementById('wedding-date-text').textContent = 'Monday, December 15, 2025';
    }
}

// Music Control
function initializeMusicControl() {
    const musicBtn = document.getElementById('music-btn');
    musicBtn.addEventListener('click', toggleMusic);
}

function toggleMusic() {
    const audio = document.getElementById('background-music');
    if (isMusicPlaying) {
        audio.pause();
        isMusicPlaying = false;
    } else {
        audio.play();
        isMusicPlaying = true;
    }
    updateMusicIcon();
}

function updateMusicIcon() {
    const icon = document.getElementById('music-icon');
    if (isMusicPlaying) {
        icon.innerHTML = '<polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"></polygon><polyline points=\"23 9 23 15 23 9\"></polyline><line x1=\"19\" y1=\"10\" x2=\"19\" y2=\"14\"></line>';
    } else {
        icon.innerHTML = '<polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"></polygon><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"></line><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"></line>';
    }
}

// Social Sharing
function shareOnFacebook() {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
}

function shareOnTwitter() {
    const url = window.location.href;
    const text = `Join us in celebrating the wedding of ${weddingData.couple.bride.nameEn} & ${weddingData.couple.groom.nameEn}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
}

function shareOnWhatsApp() {
    const url = window.location.href;
    const text = `Join us in celebrating the wedding of ${weddingData.couple.bride.nameEn} & ${weddingData.couple.groom.nameEn} ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'width=600,height=400');
}