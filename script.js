// Character Data
const characters = {
    leon: {
        name: 'Leon',
        emoji: '🦎',
        rarity: 'Efsanevi',
        health: 90,
        damage: 85,
        speed: 95,
        description: 'Hızlı ve gizli bir karakter'
    },
    spike: {
        name: 'Spike',
        emoji: '🌵',
        rarity: 'Efsanevi',
        health: 80,
        damage: 90,
        speed: 70,
        description: 'Dikenli ve güçlü bir karakter'
    },
    colt: {
        name: 'Colt',
        emoji: '🔫',
        rarity: 'Nadir',
        health: 70,
        damage: 80,
        speed: 85,
        description: 'Hızlı ateş yapan bir kovboy'
    },
    shelly: {
        name: 'Shelly',
        emoji: '🦫',
        rarity: 'Başlangıç',
        health: 85,
        damage: 75,
        speed: 65,
        description: 'Başlangıç karakteri'
    },
    bull: {
        name: 'Bull',
        emoji: '🐂',
        rarity: 'Nadir',
        health: 95,
        damage: 88,
        speed: 60,
        description: 'Güçlü ve ağır bir karakter'
    },
    bea: {
        name: 'Bea',
        emoji: '🐝',
        rarity: 'Efsanevi',
        health: 75,
        damage: 92,
        speed: 80,
        description: 'Arı gibi hızlı ve tehlikeli'
    }
};

// Game State
let gameState = {
    selectedCharacter: null,
    touchCount: 0,
    score: 0,
    soundEnabled: true,
    isGameActive: false
};

// DOM Elements
const characterCards = document.querySelectorAll('.character-card');
const gameCanvas = document.getElementById('gameCanvas');
const touchIndicator = document.getElementById('touchIndicator');
const displayImage = document.getElementById('displayImage');
const characterName = document.getElementById('characterName');
const characterRarity = document.getElementById('characterRarity');
const healthBar = document.getElementById('healthBar');
const damageBar = document.getElementById('damageBar');
const speedBar = document.getElementById('speedBar');
const touchCountDisplay = document.getElementById('touchCount');
const scoreDisplay = document.getElementById('score');
const resetBtn = document.getElementById('resetBtn');
const soundBtn = document.getElementById('soundBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupCharacterCards();
    setupGameCanvas();
    setupButtons();
});

// Character Card Setup
function setupCharacterCards() {
    characterCards.forEach(card => {
        card.addEventListener('click', selectCharacter);
        card.addEventListener('touchstart', (e) => {
            e.preventDefault();
            selectCharacter.call(card);
        });
    });
}

function selectCharacter() {
    const characterKey = this.dataset.character;
    const character = characters[characterKey];

    // Remove active class from all cards
    characterCards.forEach(card => card.classList.remove('active'));
    this.classList.add('active');

    // Update game state
    gameState.selectedCharacter = characterKey;
    gameState.isGameActive = true;

    // Update display
    displayImage.textContent = character.emoji;
    characterName.textContent = character.name;
    characterRarity.textContent = character.rarity;

    // Update stat bars
    healthBar.style.width = character.health + '%';
    damageBar.style.width = character.damage + '%';
    speedBar.style.width = character.speed + '%';

    // Activate game canvas
    gameCanvas.classList.add('active');

    // Play sound
    playSound('select');
}

// Game Canvas Setup
function setupGameCanvas() {
    gameCanvas.addEventListener('click', handleGameCanvasInteraction);
    gameCanvas.addEventListener('touchstart', handleGameCanvasInteraction);
    gameCanvas.addEventListener('touchmove', (e) => e.preventDefault());
}

function handleGameCanvasInteraction(e) {
    if (!gameState.isGameActive) return;

    e.preventDefault();

    // Get touch/click position
    const rect = gameCanvas.getBoundingClientRect();
    let x, y;

    if (e.touches) {
        x = e.touches[0].clientX - rect.left;
        y = e.touches[0].clientY - rect.top;
    } else {
        x = e.clientX - rect.left;
        y = e.clientY - rect.top;
    }

    // Show touch indicator
    showTouchIndicator(x, y);

    // Update game stats
    gameState.touchCount++;
    gameState.score += Math.floor(Math.random() * 50) + 10;

    touchCountDisplay.textContent = gameState.touchCount;
    scoreDisplay.textContent = gameState.score;

    // Play sound
    playSound('touch');

    // Visual feedback
    createParticle(x, y);
}

function showTouchIndicator(x, y) {
    touchIndicator.style.left = (x - 25) + 'px';
    touchIndicator.style.top = (y - 25) + 'px';
    touchIndicator.classList.add('active');

    setTimeout(() => {
        touchIndicator.classList.remove('active');
    }, 600);
}

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = '2em';
    particle.style.pointerEvents = 'none';
    particle.style.animation = 'float 1s ease-out forwards';
    particle.textContent = '+10';
    particle.style.color = 'var(--primary-color)';

    gameCanvas.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
}

// Button Setup
function setupButtons() {
    resetBtn.addEventListener('click', resetGame);
    resetBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        resetGame();
    });

    soundBtn.addEventListener('click', toggleSound);
    soundBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        toggleSound();
    });
}

function resetGame() {
    gameState.touchCount = 0;
    gameState.score = 0;
    gameState.selectedCharacter = null;
    gameState.isGameActive = false;

    // Reset display
    characterCards.forEach(card => card.classList.remove('active'));
    gameCanvas.classList.remove('active');
    displayImage.textContent = '👋';
    characterName.textContent = 'Bir karakter seç';
    characterRarity.textContent = '';
    healthBar.style.width = '0%';
    damageBar.style.width = '0%';
    speedBar.style.width = '0%';
    touchCountDisplay.textContent = '0';
    scoreDisplay.textContent = '0';

    playSound('reset');
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    soundBtn.style.opacity = gameState.soundEnabled ? '1' : '0.5';
    playSound('toggle');
}

// Sound Effects (using Web Audio API)
function playSound(type) {
    if (!gameState.soundEnabled) return;

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch (type) {
        case 'select':
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
            break;

        case 'touch':
            oscillator.frequency.value = 600;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
            break;

        case 'reset':
            oscillator.frequency.value = 400;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
            break;

        case 'toggle':
            oscillator.frequency.value = 700;
            gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.15);
            break;
    }
}

// Touch Optimization
document.addEventListener('touchmove', (e) => {
    if (e.target === gameCanvas) {
        e.preventDefault();
    }
}, { passive: false });

// Prevent double-tap zoom
document.addEventListener('touchend', (e) => {
    if (e.changedTouches.length === 1) {
        const touch = e.changedTouches[0];
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        if (target && (target.classList.contains('character-card') || target.classList.contains('btn'))) {
            e.preventDefault();
        }
    }
}, { passive: false });
