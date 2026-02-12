// Global Variables
let hugCount = 0;
let kissCount = 0;
const hugButton = document.getElementById('hugButton');
const hugCountDisplay = document.getElementById('hugCount');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const ourSongAudio = document.getElementById('ourSongAudio');
const particlesContainer = document.querySelector('.particles');

// Stat elements
const hugStat = document.getElementById('hugStat');
const kissStat = document.getElementById('kissStat');
const playSongBtn = document.getElementById('playSongBtn');

// Particle System
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.size = Math.random() * 10 + 5;
        this.shape = Math.random() > 0.5 ? '❤️' : '✨';
    }

    update() {
        this.life -= this.decay;
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2; // gravity
    }

    draw(canvas, ctx) {
        ctx.globalAlpha = this.life;
        ctx.font = `${this.size}px Arial`;
        ctx.fillText(this.shape, this.x, this.y);
        ctx.globalAlpha = 1;
    }
}

// Generate Random Stars
function generateStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 50;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.style.position = 'fixed';
        star.style.width = '2px';
        star.style.height = '2px';
        star.style.background = 'white';
        star.style.borderRadius = '50%';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.zIndex = '1';
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`;
        starsContainer.appendChild(star);
    }

    // Add twinkle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Generate Floating Emojis Around Page
function generateFloatingEmojis() {
    const floatingContainer = document.getElementById('floating-elements');
    const emojis = ['🤗', '💕', '❤️', '🌹', '✨', '😍', '💑', '🎀', '💖', '💗', '💘', '🥰'];
    const emojiCount = 20;

    for (let i = 0; i < emojiCount; i++) {
        const emoji = document.createElement('div');
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 100;
        const randomDelay = Math.random() * 5;
        const randomDuration = Math.random() * 3 + 4;
        const randomSize = Math.random() * 20 + 30;

        emoji.textContent = randomEmoji;
        emoji.style.position = 'fixed';
        emoji.style.left = randomX + '%';
        emoji.style.top = randomY + '%';
        emoji.style.fontSize = randomSize + 'px';
        emoji.style.opacity = '0.6';
        emoji.style.zIndex = '2';
        emoji.style.pointerEvents = 'none';
        emoji.style.animation = `float-around ${randomDuration}s ease-in-out infinite`;
        emoji.style.animationDelay = randomDelay + 's';

        floatingContainer.appendChild(emoji);
    }

    // Add float animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float-around {
            0% {
                transform: translateY(0) rotate(0deg) scale(1);
                opacity: 0.3;
            }
            50% {
                transform: translateY(-50px) rotate(180deg) scale(1.2);
                opacity: 0.8;
            }
            100% {
                transform: translateY(0) rotate(360deg) scale(1);
                opacity: 0.3;
            }
        }
    `;
    if (!document.querySelector('style[data-float-emoji]')) {
        floatStyle.setAttribute('data-float-emoji', '');
        document.head.appendChild(floatStyle);
    }
}

// Hug Button Functionality
hugButton.addEventListener('click', function() {
    hugCount++;
    hugCountDisplay.textContent = hugCount;

    // MASSIVE HUG EFFECTS
    triggerMassiveHugEffect();
});

// Add pulse animation to style
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }

    @keyframes mega-pulse {
        0% { transform: scale(1); box-shadow: 0 10px 30px rgba(255, 20, 68, 0.3); }
        25% { transform: scale(1.15); box-shadow: 0 20px 50px rgba(255, 20, 68, 0.5); }
        50% { transform: scale(1.1); box-shadow: 0 15px 40px rgba(255, 20, 68, 0.4); }
        75% { transform: scale(1.12); box-shadow: 0 20px 50px rgba(255, 20, 68, 0.5); }
        100% { transform: scale(1); box-shadow: 0 10px 30px rgba(255, 20, 68, 0.3); }
    }

    @keyframes confetti-fall {
        0% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), 300px) rotate(720deg) scale(0);
            opacity: 0;
        }
    }

    @keyframes shake {
        0%, 100% { transform: translate(0, 0); }
        10% { transform: translate(-10px, -10px); }
        20% { transform: translate(10px, 10px); }
        30% { transform: translate(-10px, 10px); }
        40% { transform: translate(10px, -10px); }
        50% { transform: translate(-8px, -8px); }
        60% { transform: translate(8px, 8px); }
        70% { transform: translate(-5px, 5px); }
        80% { transform: translate(5px, -5px); }
        90% { transform: translate(-2px, 2px); }
    }

    @keyframes rainbow-pulse {
        0% { 
            background: #ff1744;
            transform: scale(1);
        }
        25% { 
            background: #f50057;
        }
        50% { 
            background: #ff4081;
            transform: scale(1.5);
        }
        75% { 
            background: #e91e63;
        }
        100% { 
            background: #ff1744;
            transform: scale(1);
        }
    }

    @keyframes balloon-float {
        0% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-500px) translateX(var(--drift)) scale(0.8);
            opacity: 0;
        }
    }

    @keyframes light-burst {
        0% {
            width: 0;
            height: 0;
            opacity: 1;
        }
        100% {
            width: 600px;
            height: 600px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// SCREEN SHAKE EFFECT
function screenShake(intensity = 1, duration = 500) {
    const html = document.documentElement;
    const startTime = Date.now();

    const shake = () => {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress < 1) {
            const angle = Math.random() * Math.PI * 2;
            const displacement = intensity * (1 - progress) * 15;
            html.style.transform = `translate(${Math.cos(angle) * displacement}px, ${Math.sin(angle) * displacement}px)`;
            requestAnimationFrame(shake);
        } else {
            html.style.transform = 'translate(0, 0)';
        }
    };

    shake();
}

// MASSIVE CONFETTI BURST
function createMassiveConfetti(x, y) {
    const confettiCount = 80;
    const colors = ['#ff1744', '#f50057', '#ff4081', '#e91e63', '#ffc400', '#00e5ff', '#00bcd4'];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const size = Math.random() * 12 + 5;
        const angle = (Math.PI * 2 * i) / confettiCount;
        const velocity = Math.random() * 15 + 8;

        confetti.style.position = 'fixed';
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.setProperty('--vx', Math.cos(angle) * velocity);
        confetti.style.setProperty('--vy', Math.sin(angle) * velocity);
        confetti.style.animation = `confetti-burst ${Math.random() * 1 + 2}s ease-out forwards`;
        confetti.style.zIndex = '999';

        document.body.appendChild(confetti);

        const keyframes = `
            @keyframes confetti-burst {
                0% {
                    transform: translate(0, 0) rotate(0deg) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(
                        calc(var(--vx) * 50px),
                        calc(var(--vy) * 50px)
                    ) rotate(720deg) scale(0);
                    opacity: 0;
                }
            }
        `;

        if (!document.querySelector(`style[data-confetti-burst]`)) {
            const styleSheet = document.createElement('style');
            styleSheet.setAttribute('data-confetti-burst', '');
            styleSheet.textContent = keyframes;
            document.head.appendChild(styleSheet);
        }

        setTimeout(() => confetti.remove(), 3000);
    }
}

// RAINBOW WAVE EFFECT
function createRainbowWave(x, y) {
    const wave = document.createElement('div');
    wave.style.position = 'fixed';
    wave.style.left = x + 'px';
    wave.style.top = y + 'px';
    wave.style.width = '0px';
    wave.style.height = '0px';
    wave.style.borderRadius = '50%';
    wave.style.border = '3px solid';
    wave.style.borderColor = '#ff1744';
    wave.style.pointerEvents = 'none';
    wave.style.transform = 'translate(-50%, -50%)';
    wave.style.zIndex = '500';
    wave.style.animation = 'rainbow-wave 1.5s ease-out forwards';

    document.body.appendChild(wave);

    const waveStyle = document.createElement('style');
    waveStyle.textContent = `
        @keyframes rainbow-wave {
            0% {
                width: 0;
                height: 0;
                opacity: 1;
                border-color: #ff1744;
            }
            25% {
                border-color: #f50057;
            }
            50% {
                border-color: #ff4081;
            }
            75% {
                border-color: #e91e63;
            }
            100% {
                width: 400px;
                height: 400px;
                opacity: 0;
                border-color: #ff1744;
            }
        }
    `;

    if (!document.querySelector('style[data-wave]')) {
        waveStyle.setAttribute('data-wave', '');
        document.head.appendChild(waveStyle);
    }

    setTimeout(() => wave.remove(), 1500);
}

// MASSIVE SOUND EFFECT
function playMassiveSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;

        // Bass drum
        const bass = audioContext.createOscillator();
        const bassGain = audioContext.createGain();
        bass.connect(bassGain);
        bassGain.connect(audioContext.destination);
        bass.frequency.value = 80;
        bassGain.gain.setValueAtTime(0.3, now);
        bassGain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        bass.start(now);
        bass.stop(now + 0.3);

        // Mid tone
        setTimeout(() => {
            const mid = audioContext.createOscillator();
            const midGain = audioContext.createGain();
            mid.connect(midGain);
            midGain.connect(audioContext.destination);
            mid.frequency.value = 400;
            midGain.gain.setValueAtTime(0.2, now + 0.1);
            midGain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            mid.start(now + 0.1);
            mid.stop(now + 0.3);
        }, 50);

        // High tone
        setTimeout(() => {
            const high = audioContext.createOscillator();
            const highGain = audioContext.createGain();
            high.connect(highGain);
            highGain.connect(audioContext.destination);
            high.frequency.value = 800;
            highGain.gain.setValueAtTime(0.15, now + 0.2);
            highGain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
            high.start(now + 0.2);
            high.stop(now + 0.4);
        }, 100);
    } catch (e) {
        console.log('Audio not available');
    }
}

// FLOATING BALLOONS
function createFloatingBalloons() {
    const balloonCount = 10;
    const colors = ['#ff1744', '#f50057', '#ff4081', '#e91e63', '#ffc400'];

    for (let i = 0; i < balloonCount; i++) {
        const balloon = document.createElement('div');
        const size = Math.random() * 30 + 20;
        const startX = Math.random() * window.innerWidth;

        balloon.innerHTML = '🎈';
        balloon.style.position = 'fixed';
        balloon.style.left = startX + 'px';
        balloon.style.bottom = '-50px';
        balloon.style.fontSize = size + 'px';
        balloon.style.zIndex = '400';
        balloon.style.pointerEvents = 'none';
        balloon.style.setProperty('--drift', (Math.random() - 0.5) * 200 + 'px');
        balloon.style.animation = `balloon-float ${Math.random() * 4 + 4}s ease-in forwards`;

        document.body.appendChild(balloon);

        setTimeout(() => balloon.remove(), 8000);
    }
}

// LIGHT BURST EFFECT
function createLightBurst(x, y) {
    const burst = document.createElement('div');
    burst.style.position = 'fixed';
    burst.style.left = x + 'px';
    burst.style.top = y + 'px';
    burst.style.width = '0px';
    burst.style.height = '0px';
    burst.style.borderRadius = '50%';
    burst.style.background = 'radial-gradient(circle, rgba(255,23,68,0.6) 0%, rgba(255,23,68,0.3) 50%, rgba(255,23,68,0) 100%)';
    burst.style.transform = 'translate(-50%, -50%)';
    burst.style.pointerEvents = 'none';
    burst.style.zIndex = '300';
    burst.style.animation = 'light-burst 1s ease-out forwards';

    document.body.appendChild(burst);

    setTimeout(() => burst.remove(), 1000);
}

// BOUNCE HEARTS
function createBounceHearts(x, y) {
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        const angle = (Math.PI * 2 * i) / heartCount;
        const velocity = 8;

        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '30px';
        heart.style.pointerEvents = 'none';
        heart.style.setProperty('--vx', Math.cos(angle) * velocity);
        heart.style.setProperty('--vy', Math.sin(angle) * velocity);
        heart.style.animation = `heart-bounce 2s ease-out forwards`;
        heart.style.zIndex = '600';

        document.body.appendChild(heart);

        const heartStyle = document.createElement('style');
        heartStyle.textContent = `
            @keyframes heart-bounce {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                50% {
                    opacity: 1;
                }
                100% {
                    transform: translate(
                        calc(var(--vx) * 100px),
                        calc(var(--vy) * 100px - 200px)
                    ) scale(0);
                    opacity: 0;
                }
            }
        `;

        if (!document.querySelector('style[data-heart-bounce]')) {
            heartStyle.setAttribute('data-heart-bounce', '');
            document.head.appendChild(heartStyle);
        }

        setTimeout(() => heart.remove(), 2000);
    }
}

// 
function createParticleExplosion(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 20 + 15;
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = Math.random() * 8 + 4;

        particle.textContent = i % 2 === 0 ? '❤️' : '✨';
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = size + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `particle-burst 1.5s ease-out forwards`;
        particle.style.setProperty('--vx', Math.cos(angle) * velocity);
        particle.style.setProperty('--vy', Math.sin(angle) * velocity);

        document.body.appendChild(particle);

        // Animation keyframes
        const keyframes = `
            @keyframes particle-burst {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(
                        calc(var(--vx) * 100px),
                        calc(var(--vy) * 100px)
                    ) scale(0);
                    opacity: 0;
                }
            }
        `;

        if (!document.querySelector(`style[data-particle-burst]`)) {
            const styleSheet = document.createElement('style');
            styleSheet.setAttribute('data-particle-burst', '');
            styleSheet.textContent = keyframes;
            document.head.appendChild(styleSheet);
        }

        setTimeout(() => particle.remove(), 1500);
    }
}

// Confetti Effect
function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '0px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.background = ['#ff1744', '#f50057', '#ff4081', '#e91e63'][Math.floor(Math.random() * 4)];
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2}s ease-in forwards`;
    confetti.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');

    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
}

// MASSIVE HUG EFFECT - All effects combined!
function triggerMassiveHugEffect() {
    const button = hugButton;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // 1. Screen shake
    screenShake(0.8, 500);

    // 2. Button pulse
    button.style.animation = 'none';
    setTimeout(() => {
        button.style.animation = 'mega-pulse 0.6s ease-out';
    }, 10);

    // 3. Massive confetti burst
    createMassiveConfetti(centerX, centerY);

    // 4. Particle explosions (multiple)
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            createParticleExplosion(button);
        }, i * 100);
    }

    // 5. Rainbow wave effect
    createRainbowWave(centerX, centerY);

    // 6. Love message display
    showRandomLoveMessage();

    // 7. Sound effects
    playHugSound();
    playMassiveSound();

    // 8. Floating balloons
    createFloatingBalloons();

    // 9. Light burst effect
    createLightBurst(centerX, centerY);

    // 10. Bounce hearts
    createBounceHearts(centerX, centerY);
}

// Love Messages
const loveMessages = [
    "You're my favorite hug! 🤗",
    "Forever in your arms ❤️",
    "You complete me 💕",
    "My heart beats for you 💗",
    "You're my everything 🌟",
    "Together is my favorite place 💑",
    "I love you more every day 💕",
    "You make life beautiful 🌹",
    "My soulmate forever ✨",
    "Best hug ever! 🤗",
    "You make me smile 😊",
    "Forever and always ❤️",
    "My heart skips with you 💕",
    "I'm so lucky to have you 🌟",
    "You are my sunshine ☀️",
    "Love you endlessly 💞",
    "You complete my world ✨",
    "My beautiful love 🌹",
    "Together we're unstoppable 💪",
    "You're my greatest blessing 🙏"
];

function showRandomLoveMessage() {
    const message = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    const messageDiv = document.createElement('div');

    messageDiv.textContent = message;
    messageDiv.style.position = 'fixed';
    messageDiv.style.left = '50%';
    messageDiv.style.top = '50%';
    messageDiv.style.transform = 'translate(-50%, -50%)';
    messageDiv.style.background = 'rgba(255, 20, 68, 0.95)';
    messageDiv.style.color = 'white';
    messageDiv.style.padding = '20px 40px';
    messageDiv.style.borderRadius = '30px';
    messageDiv.style.fontSize = '1.3rem';
    messageDiv.style.fontWeight = 'bold';
    messageDiv.style.zIndex = '1000';
    messageDiv.style.animation = 'messagePopUp 1.5s ease-out forwards';
    messageDiv.style.boxShadow = '0 10px 30px rgba(255, 20, 68, 0.4)';
    messageDiv.style.pointerEvents = 'none';

    document.body.appendChild(messageDiv);

    // Add animation
    const msgStyle = document.createElement('style');
    msgStyle.textContent = `
        @keyframes messagePopUp {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
        }
    `;
    if (!document.querySelector('style[data-message]')) {
        msgStyle.setAttribute('data-message', '');
        document.head.appendChild(msgStyle);
    }

    setTimeout(() => messageDiv.remove(), 1500);
}

// Sound Effects
function playHugSound() {
    // Create a simple audioContext to generate a beep sound
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 300;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {
        console.log('Audio not available');
    }
}

// Music Toggle
let isMusicPlaying = false;
musicToggle.addEventListener('click', function() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.textContent = '🔇';
        isMusicPlaying = false;
    } else {
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().catch(err => console.log('Audio play error:', err));
        musicToggle.textContent = '🔊';
        isMusicPlaying = true;
    }
});

// Ambient Music (using Web Audio API) - Romantic Background Music
let audioContext = null;
let musicOscillators = [];

function initAudioContext() {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not available');
        }
    }
    return audioContext;
}

function playAmbientMusic() {
    const ctx = initAudioContext();
    if (!ctx) return;

    // Beautiful romantic melody - Love Song Pattern
    const now = ctx.currentTime;
    const melody = [
        { freq: 329.63, duration: 0.4 }, // E - Do
        { freq: 392.00, duration: 0.4 }, // G - Mi
        { freq: 440.00, duration: 0.4 }, // A - Sol
        { freq: 493.88, duration: 0.8 }, // B - Ti (held)
        { freq: 440.00, duration: 0.4 }, // A - Sol
        { freq: 392.00, duration: 0.4 }, // G - Mi
        { freq: 329.63, duration: 0.4 }, // E - Do
        { freq: 293.66, duration: 0.8 }, // D - Re (held)
        { freq: 349.23, duration: 0.4 }, // F - Fa
        { freq: 392.00, duration: 0.4 }, // G - Sol
        { freq: 440.00, duration: 1.0 }, // A - Long note
    ];

    let currentTime = now;

    melody.forEach((note) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.value = note.freq;

        // Smooth attack and release
        gain.gain.setValueAtTime(0, currentTime);
        gain.gain.linearRampToValueAtTime(0.15, currentTime + 0.05);
        gain.gain.linearRampToValueAtTime(0.15, currentTime + note.duration - 0.1);
        gain.gain.linearRampToValueAtTime(0, currentTime + note.duration);

        osc.start(currentTime);
        osc.stop(currentTime + note.duration);

        currentTime += note.duration;
        musicOscillators.push(osc);
    });
}

function playRomanticSong() {
    const ctx = initAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Play a beautiful romantic chord progression
    const chords = [
        // Chord 1: C Major
        { notes: [261.63, 329.63, 392.00], duration: 1.5 },
        // Chord 2: A Minor
        { notes: [220.00, 293.66, 440.00], duration: 1.5 },
        // Chord 3: F Major
        { notes: [261.63, 349.23, 392.00], duration: 1.5 },
        // Chord 4: G Major
        { notes: [293.33, 392.00, 493.88], duration: 1.5 },
        // Back to C
        { notes: [261.63, 329.63, 392.00], duration: 2.0 },
    ];

    let currentTime = now;

    chords.forEach((chord) => {
        chord.notes.forEach((freq) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0, currentTime);
            gain.gain.linearRampToValueAtTime(0.1, currentTime + 0.1);
            gain.gain.linearRampToValueAtTime(0.1, currentTime + chord.duration - 0.2);
            gain.gain.linearRampToValueAtTime(0, currentTime + chord.duration);

            osc.start(currentTime);
            osc.stop(currentTime + chord.duration);

            musicOscillators.push(osc);
        });

        currentTime += chord.duration;
    });

    // Add melody on top
    setTimeout(() => playAmbientMusic(), 500);
}

// Smooth Scroll Animation
function smoothScroll(target, duration) {
    const start = window.scrollY;
    const distance = target - start;
    let startTime = null;

    const animation = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        window.scrollTo(0, start + distance * easeInOutQuad(progress));

        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    };

    requestAnimationFrame(animation);
}

function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// Mouse Cursor Trail Effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createCursorTrail(e.clientX, e.clientY);
    }
});

function createCursorTrail(x, y) {
    const trail = document.createElement('div');
    trail.textContent = '✨';
    trail.style.position = 'fixed';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    trail.style.fontSize = '20px';
    trail.style.pointerEvents = 'none';
    trail.style.zIndex = '5';
    trail.style.animation = 'trailFade 1s ease-out forwards';

    document.body.appendChild(trail);

    const trailStyle = document.createElement('style');
    trailStyle.textContent = `
        @keyframes trailFade {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(0, -30px) scale(0);
            }
        }
    `;

    if (!document.querySelector('style[data-trail]')) {
        trailStyle.setAttribute('data-trail', '');
        document.head.appendChild(trailStyle);
    }

    setTimeout(() => trail.remove(), 1000);
}

// Keyboard Interactions
document.addEventListener('keydown', (e) => {
    // Press space to send hug
    if (e.code === 'Space') {
        e.preventDefault();
        hugButton.click();
    }
});

// Easter Egg: Konami Code
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
let konamiIndex = 0;

// SPECIAL BUTTONS SETUP
function setupSpecialButtons() {
    const kissBtn = document.querySelector('.kiss-btn');
    const danceBtn = document.querySelector('.dance-btn');
    const musicBtn = document.querySelector('.music-btn');
    const flowersBtn = document.querySelector('.flowers-btn');

    if (kissBtn) kissBtn.addEventListener('click', triggerKissEffect);
    if (danceBtn) danceBtn.addEventListener('click', triggerDanceEffect);
    if (musicBtn) musicBtn.addEventListener('click', triggerSongEffect);
    if (flowersBtn) flowersBtn.addEventListener('click', triggerFlowersEffect);
}

// KISS EFFECT
function triggerKissEffect() {
    kissCount++;
    kissStat.textContent = kissCount;

    const kissBtn = document.querySelector('.kiss-btn');
    const rect = kissBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Kiss particles
    for (let i = 0; i < 20; i++) {
        const kiss = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = Math.random() * 8 + 4;

        kiss.textContent = '💋';
        kiss.style.position = 'fixed';
        kiss.style.left = x + 'px';
        kiss.style.top = y + 'px';
        kiss.style.fontSize = '25px';
        kiss.style.pointerEvents = 'none';
        kiss.style.setProperty('--vx', Math.cos(angle) * velocity);
        kiss.style.setProperty('--vy', Math.sin(angle) * velocity);
        kiss.style.animation = `particle-burst 1.5s ease-out forwards`;
        kiss.style.zIndex = '600';

        document.body.appendChild(kiss);
        setTimeout(() => kiss.remove(), 1500);
    }

    showRandomLoveMessage();
    playHugSound();
    screenShake(0.5, 300);
}

// DANCE EFFECT
function triggerDanceEffect() {
    const danceBtn = document.querySelector('.dance-btn');
    
    // Rotate button
    danceBtn.style.animation = 'spin-dance 1s ease-out';

    // Create spinning elements
    for (let i = 0; i < 12; i++) {
        const dancer = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 12;
        const x = window.innerWidth / 2 + Math.cos(angle) * 100;
        const y = window.innerHeight / 2 + Math.sin(angle) * 100;

        dancer.textContent = '💃';
        dancer.style.position = 'fixed';
        dancer.style.left = x + 'px';
        dancer.style.top = y + 'px';
        dancer.style.fontSize = '30px';
        dancer.style.pointerEvents = 'none';
        dancer.style.animation = `dance-around 2s ease-in-out infinite`;
        dancer.style.setProperty('--angle', angle);
        dancer.style.zIndex = '400';

        document.body.appendChild(dancer);

        const danceStyle = document.createElement('style');
        danceStyle.textContent = `
            @keyframes dance-around {
                0%, 100% { transform: rotate(0deg) scale(1); }
                50% { transform: rotate(360deg) scale(1.2); }
            }
            @keyframes spin-dance {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;

        if (!document.querySelector('style[data-dance]')) {
            danceStyle.setAttribute('data-dance', '');
            document.head.appendChild(danceStyle);
        }

        setTimeout(() => dancer.remove(), 2000);
    }

    showRandomLoveMessage();
    playMassiveSound();
}

// SONG EFFECT
function triggerSongEffect() {
    const musicBtn = document.querySelector('.music-btn');

    // Animate button
    musicBtn.style.animation = 'pulse-music 2s ease-in-out infinite';

    // Create floating music notes
    const notes = ['🎵', '🎶', '🎼'];
    for (let i = 0; i < 15; i++) {
        const note = document.createElement('div');
        const x = Math.random() * window.innerWidth;
        const y = window.innerHeight;

        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.position = 'fixed';
        note.style.left = x + 'px';
        note.style.top = y + 'px';
        note.style.fontSize = '30px';
        note.style.pointerEvents = 'none';
        note.style.animation = `float-note ${Math.random() * 2 + 3}s ease-out forwards`;
        note.style.setProperty('--drift', (Math.random() - 0.5) * 200 + 'px');
        note.style.zIndex = '400';

        document.body.appendChild(note);

        const noteStyle = document.createElement('style');
        noteStyle.textContent = `
            @keyframes float-note {
                0% {
                    opacity: 1;
                    transform: translateY(0) translateX(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-500px) translateX(var(--drift)) scale(0);
                }
            }
            @keyframes pulse-music {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.1); }
            }
        `;

        if (!document.querySelector('style[data-note]')) {
            noteStyle.setAttribute('data-note', '');
            document.head.appendChild(noteStyle);
        }

        setTimeout(() => note.remove(), 5000);
    }

    // Play the actual romantic song from file
    ourSongAudio.currentTime = 0;
    ourSongAudio.play().catch(err => console.log('Audio play error:', err));
    showRandomLoveMessage();
}

function playRomanticSongSequence() {
    // Play the actual song file
    ourSongAudio.currentTime = 0;
    ourSongAudio.play().catch(err => console.log('Audio play error:', err));

    // Show song message
    setTimeout(() => {
        showSongMessage();
    }, 1000);
}

function showSongMessage() {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = '🎵 உனக்காக பொறந்தேனே 💕 For You, I Was Born';
    messageDiv.style.position = 'fixed';
    messageDiv.style.left = '50%';
    messageDiv.style.top = '50%';
    messageDiv.style.transform = 'translate(-50%, -50%)';
    messageDiv.style.background = 'rgba(255, 20, 68, 0.95)';
    messageDiv.style.color = 'white';
    messageDiv.style.padding = '30px 50px';
    messageDiv.style.borderRadius = '30px';
    messageDiv.style.fontSize = '1.5rem';
    messageDiv.style.fontWeight = 'bold';
    messageDiv.style.zIndex = '1000';
    messageDiv.style.animation = 'songMessageAnim 3.5s ease-out forwards';
    messageDiv.style.boxShadow = '0 10px 40px rgba(255, 20, 68, 0.5)';
    messageDiv.style.pointerEvents = 'none';
    messageDiv.style.textAlign = 'center';

    document.body.appendChild(messageDiv);

    const msgStyle = document.createElement('style');
    msgStyle.textContent = `
        @keyframes songMessageAnim {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0);
            }
            20% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            80% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0);
            }
        }
    `;

    if (!document.querySelector('style[data-song-msg]')) {
        msgStyle.setAttribute('data-song-msg', '');
        document.head.appendChild(msgStyle);
    }

    // Particle burst on song
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 50);
    }

    setTimeout(() => messageDiv.remove(), 3500);
}
function triggerFlowersEffect() {
    const flowersBtn = document.querySelector('.flowers-btn');
    const rect = flowersBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Create falling flowers
    for (let i = 0; i < 30; i++) {
        const flower = document.createElement('div');
        const startX = Math.random() * window.innerWidth;
        const delay = Math.random() * 0.5;
        const duration = Math.random() * 2 + 3;

        flower.textContent = '🌹';
        flower.style.position = 'fixed';
        flower.style.left = startX + 'px';
        flower.style.top = '-50px';
        flower.style.fontSize = '30px';
        flower.style.pointerEvents = 'none';
        flower.style.animation = `flower-fall ${duration}s ease-in forwards`;
        flower.style.animationDelay = delay + 's';
        flower.style.zIndex = '400';
        flower.style.setProperty('--drift', (Math.random() - 0.5) * 200 + 'px');

        document.body.appendChild(flower);

        const flowerStyle = document.createElement('style');
        flowerStyle.textContent = `
            @keyframes flower-fall {
                0% {
                    opacity: 1;
                    transform: translateY(0) translateX(0) rotate(0deg) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(100vh) translateX(var(--drift)) rotate(360deg) scale(0);
                }
            }
        `;

        if (!document.querySelector('style[data-flower]')) {
            flowerStyle.setAttribute('data-flower', '');
            document.head.appendChild(flowerStyle);
        }

        setTimeout(() => flower.remove(), (duration + delay) * 1000);
    }

    screenShake(0.3, 400);
    showRandomLoveMessage();
    playHugSound();
}

// Initialize
window.addEventListener('load', () => {
    generateStars();
    generateFloatingEmojis();

    // Welcome animation
    const content = document.querySelector('.content');
    content.style.animation = 'slideIn 0.8s ease-out';

    // Add some initial floating messages
    setInterval(() => {
        if (Math.random() > 0.7) {
            const randomX = Math.random() * window.innerWidth;
            const randomY = Math.random() * window.innerHeight;
            createCursorTrail(randomX, randomY);
        }
    }, 2000);

    // Setup special buttons
    setupSpecialButtons();

    // Setup our song button
    if (playSongBtn) {
        playSongBtn.addEventListener('click', () => {
            playSongBtn.textContent = '⏸️ Now Playing...';
            playRomanticSongSequence();
            
            setTimeout(() => {
                playSongBtn.textContent = '▶️ Play Our Song';
            }, 8000);
        });
    }
});

// Easter Egg: Konami Code listener
document.addEventListener('keydown', (e) => {
    if (e.code === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            triggerEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function triggerEasterEgg() {
    // Trigger massive confetti celebration
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 30);
    }

    // Play special effect
    const easterEggDiv = document.createElement('div');
    easterEggDiv.textContent = '🎉 LOVE EXPLOSION! 🎉';
    easterEggDiv.style.position = 'fixed';
    easterEggDiv.style.left = '50%';
    easterEggDiv.style.top = '50%';
    easterEggDiv.style.transform = 'translate(-50%, -50%)';
    easterEggDiv.style.fontSize = '3rem';
    easterEggDiv.style.zIndex = '2000';
    easterEggDiv.style.animation = 'bounce 1s ease-out';
    easterEggDiv.style.pointerEvents = 'none';

    document.body.appendChild(easterEggDiv);

    const easterStyle = document.createElement('style');
    easterStyle.textContent = `
        @keyframes bounce {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            50% {
                transform: translate(-50%, -50%) scale(1.2);
            }
            100% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 0;
            }
        }
    `;
    if (!document.querySelector('style[data-easter]')) {
        easterStyle.setAttribute('data-easter', '');
        document.head.appendChild(easterStyle);
    }

    setTimeout(() => easterEggDiv.remove(), 1000);
}