/* ============================================================================
   HAPPY BIRTHDAY MALAVIKA — INTERACTIVE SCRIPT

   ----------------------------------------------------------------------------
   HOW TO ADD YOUR PHOTOS AND QUOTES
   ----------------------------------------------------------------------------
   1. Drop your photo files into the folder: assets/photos/
   2. Edit the SLIDES array below. Each photo can have:
        file    : the filename in assets/photos/
        quote   : the quote / message that appears with that photo
        caption : a small italic line below the quote (e.g. a date or place)

   ----------------------------------------------------------------------------
   HOW TO ADD YOUR AUDIO
   ----------------------------------------------------------------------------
   1. Drop your song into the folder: assets/audio/
   2. Either name your file 'song.mp3'
      OR change AUDIO_FILE below to your filename.
   ============================================================================ */

// ====== EDIT YOUR SLIDES BELOW ======
const SLIDES = [
    { file: 'photo1.jpg',  quote: '"Happy Birthday to the girl who makes every room brighter just by walking in."', caption: 'sunshine in human form' },
    { file: 'photo2.jpg',  quote: '"You\'re the kind of magic the world doesn\'t make often. Happy birthday, Malavika."', caption: 'one of one' },
    { file: 'photo3.jpg',  quote: '"There\'s no one quite like you. Today the universe agrees."', caption: 'an original — always' },
    { file: 'photo4.jpg',  quote: '"Your smile is my favorite kind of birthday gift."', caption: 'never stop smiling like that' },
    { file: 'photo5.jpg',  quote: '"You make ordinary days feel like celebrations. Imagine what your actual birthday will feel like."', caption: 'go enjoy every second' },
    { file: 'photo6.jpg',  quote: '"You\'re a soft place in a loud world. Today the loud world celebrates you."', caption: 'gentle, warm, wonderful' },
    { file: 'photo7.jpg',  quote: '"Some people sparkle. You shine."', caption: 'bright, bright girl' },
    { file: 'photo8.jpg',  quote: '"Happy birthday to the girl who is kind even when no one\'s looking."', caption: 'and that\'s rare' },
    { file: 'photo9.jpg',  quote: '"You are everyone\'s favorite story. Especially today."', caption: 'the main character' },
    { file: 'photo10.jpg', quote: '"Cheers to you — your laugh, your dreams, your impossibly good heart."', caption: 'today is yours' },
    { file: 'photo11.jpg', quote: '"You don\'t just have a good vibe — you ARE the vibe."', caption: 'iconic, always' },
    { file: 'photo12.jpg', quote: '"Birthdays are for celebrating. The world celebrates you, Malavika."', caption: 'with bells on' },
    { file: 'photo13.jpg', quote: '"You wear kindness like it was made for you."', caption: 'tailor-made' },
    { file: 'photo14.jpg', quote: '"Your laugh deserves its own birthday. (We\'ll save that for next year.)"', caption: 'best sound on earth' },
    { file: 'photo15.jpg', quote: '"You\'re the sunshine and the soft rain. The world needs both. Happy birthday, beautiful."', caption: 'all the good weather' },
    { file: 'photo16.jpg', quote: '"You make the small things feel important. So today — the smallest details of your day — should feel like magic."', caption: 'every little thing' },
    { file: 'photo17.jpg', quote: '"Confetti, cake, and a big loud cheer for the most wonderful girl I know."', caption: '🎉 Malavika, the legend 🎉' },
    { file: 'photo18.jpg', quote: '"You are loved. Loudly. Quietly. Completely."', caption: 'today and every day' },
    { file: 'photo19.jpg', quote: '"Happy birthday to a heart so big the world can barely hold it."', caption: 'big-hearted girl' },
    { file: 'photo20.jpg', quote: '"You make 365 days feel like a holiday. Today gets to be the best one."', caption: 'the official Malavika holiday' },
    { file: 'photo21.jpg', quote: '"There are people who light up rooms. And then there\'s you, who lights up entire days."', caption: 'sun in a person' },
    { file: 'photo22.jpg', quote: '"You are exactly enough — and exactly everything."', caption: 'never doubt this' },
    { file: 'photo23.jpg', quote: '"Wishing you a year as wonderful as you make everyone else\'s."', caption: 'your turn now' },
    { file: 'photo24.jpg', quote: '"You\'re the best part of so many days. Today, be the best part of yours."', caption: 'the main attraction' },
    { file: 'photo25.jpg', quote: '"Some birthdays are loud. Some are quiet. May yours be exactly the kind you need."', caption: 'whatever feels good today' },
    { file: 'photo26.jpg', quote: '"You\'re proof that the world still makes good things."', caption: 'living proof' },
    { file: 'photo27.jpg', quote: '"Today is for you — your favorite people, your favorite food, your favorite music. Take it all."', caption: 'enjoy every bit' },
    { file: 'photo28.jpg', quote: '"You deserve birthdays full of cake and Tuesdays full of joy. Here\'s to both."', caption: 'all year, every year' },
    { file: 'photo29.jpg', quote: '"The world got better the day you arrived. Today is just a reminder."', caption: 'a very good day' },
    { file: 'photo30.jpg', quote: '"Happy birthday, Malavika. Today, tomorrow, always — celebrate the wonder that is you."', caption: 'with all my heart 💖' },
];

const AUDIO_FILE = 'song.mp3';
const SLIDE_INTERVAL = 6000;
// ======================================

// ====== INTRO GATE ======
const enterBtn = document.getElementById('enterBtn');
const intro = document.getElementById('intro');
const main = document.getElementById('main');
const bgMusic = document.getElementById('bgMusic');
const musicPlayer = document.getElementById('musicPlayer');

if (AUDIO_FILE !== 'song.mp3') {
    bgMusic.querySelector('source').src = `assets/audio/${AUDIO_FILE}`;
    bgMusic.load();
}

enterBtn.addEventListener('click', () => {
    intro.classList.add('fade-out');
    main.classList.remove('hidden');

    bgMusic.volume = 0.55;
    bgMusic.play().catch(() => {
        musicPlayer.classList.add('paused');
        iconPlay.classList.remove('hidden');
        iconPause.classList.add('hidden');
    });

    setTimeout(() => {
        intro.style.display = 'none';
        initParticles();
        observeReveal();
        startSlideshow();
    }, 1200);

    setTimeout(launchConfetti, 900);
});

// ====== MUSIC TOGGLE ======
const musicToggle = document.getElementById('musicToggle');
const iconPlay = musicToggle.querySelector('.icon-play');
const iconPause = musicToggle.querySelector('.icon-pause');

musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) bgMusic.play();
    else bgMusic.pause();
});

bgMusic.addEventListener('play', () => {
    iconPlay.classList.add('hidden');
    iconPause.classList.remove('hidden');
    musicPlayer.classList.remove('paused');
});
bgMusic.addEventListener('pause', () => {
    iconPlay.classList.remove('hidden');
    iconPause.classList.add('hidden');
    musicPlayer.classList.add('paused');
});

// ====== SLIDESHOW ======
const slideTrack = document.getElementById('slideTrack');
const slideDots = document.getElementById('slideDots');
const slidePrev = document.getElementById('slidePrev');
const slideNext = document.getElementById('slideNext');
const slidePlayPause = document.getElementById('slidePlayPause');
const slideFullscreen = document.getElementById('slideFullscreen');
const slideCurrent = document.getElementById('slideCurrent');
const slideTotal = document.getElementById('slideTotal');
const ssPlay = slidePlayPause.querySelector('.ss-play');
const ssPause = slidePlayPause.querySelector('.ss-pause');

let currentSlide = 0;
let slideTimer = null;
let isPlaying = true;

slideTotal.textContent = SLIDES.length;

SLIDES.forEach((s, idx) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (idx === 0 ? ' active' : '');
    slide.dataset.idx = idx;

    // Blurred backdrop (so the photo never gets cropped — it's contained, with a soft blur of itself behind)
    const backdrop = document.createElement('img');
    backdrop.className = 'slide-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.loading = idx < 3 ? 'eager' : 'lazy';
    backdrop.src = `assets/photos/${s.file}`;

    // Main centered image
    const img = document.createElement('img');
    img.className = 'slide-img';
    img.loading = idx < 3 ? 'eager' : 'lazy';
    img.alt = `Memory ${idx + 1}`;
    img.src = `assets/photos/${s.file}`;

    img.addEventListener('error', () => {
        slide.innerHTML = `
            <div class="slide-placeholder">
                <span>📷</span>
                <p>Add <strong>${s.file}</strong> to <strong>assets/photos/</strong> — or rename one of your photos to match.</p>
            </div>
            <div class="slide-overlay">
                <p class="slide-quote">${s.quote}</p>
                <p class="slide-caption">${s.caption}</p>
            </div>
        `;
    });

    const overlay = document.createElement('div');
    overlay.className = 'slide-overlay';
    overlay.innerHTML = `
        <p class="slide-quote">${s.quote}</p>
        <p class="slide-caption">${s.caption}</p>
    `;

    slide.appendChild(backdrop);
    slide.appendChild(img);
    slide.appendChild(overlay);
    slideTrack.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'slide-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    slideDots.appendChild(dot);
});

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slide-dot');

function goToSlide(idx) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (idx + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Update counter
    if (slideCurrent) slideCurrent.textContent = currentSlide + 1;

    // Scroll the active dot into view *within the dot strip only* — no page scroll
    const dotsWrap = document.querySelector('.slide-dots-wrap');
    if (dotsWrap) {
        const activeDot = dots[currentSlide];
        const wrapRect = dotsWrap.getBoundingClientRect();
        const dotRect = activeDot.getBoundingClientRect();
        const offset = (dotRect.left + dotRect.width / 2) - (wrapRect.left + wrapRect.width / 2);
        dotsWrap.scrollLeft += offset;
    }

    resetSlideTimer();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startSlideshow() {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => {
        if (isPlaying) nextSlide();
    }, SLIDE_INTERVAL);
}

function resetSlideTimer() {
    if (slideTimer) clearInterval(slideTimer);
    if (isPlaying) startSlideshow();
}

slidePrev.addEventListener('click', prevSlide);
slideNext.addEventListener('click', nextSlide);

slidePlayPause.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
        ssPlay.classList.add('hidden');
        ssPause.classList.remove('hidden');
        startSlideshow();
    } else {
        ssPause.classList.add('hidden');
        ssPlay.classList.remove('hidden');
        if (slideTimer) clearInterval(slideTimer);
    }
});

slideFullscreen.addEventListener('click', () => openLightbox(currentSlide));

// Keyboard navigation — only when slideshow is in view, to avoid hijacking page nav
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('hidden')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navLightbox(-1);
        if (e.key === 'ArrowRight') navLightbox(1);
        return;
    }
    if (intro.style.display === 'none') {
        const slideshowEl = document.getElementById('slideshow');
        const rect = slideshowEl.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    }
});

// Touch swipe on slideshow
let touchStartX = 0;
const slideshowEl = document.getElementById('slideshow');
slideshowEl.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });
slideshowEl.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) prevSlide(); else nextSlide();
    }
});

// ====== LIGHTBOX ======
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxQuote = document.getElementById('lightboxQuote');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let lightboxIdx = 0;

function openLightbox(idx) {
    lightboxIdx = idx;
    updateLightbox();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function updateLightbox() {
    const s = SLIDES[lightboxIdx];
    lightboxImg.src = `assets/photos/${s.file}`;
    lightboxQuote.textContent = s.quote;
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
}

function navLightbox(direction) {
    lightboxIdx = (lightboxIdx + direction + SLIDES.length) % SLIDES.length;
    updateLightbox();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => navLightbox(-1));
lightboxNext.addEventListener('click', () => navLightbox(1));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// ====== CAKE ======
const candles = document.querySelectorAll('.candle');
const wishMessage = document.getElementById('wishMessage');

candles.forEach(candle => {
    candle.addEventListener('click', () => {
        candle.classList.add('blown');
        const allBlown = [...candles].every(c => c.classList.contains('blown'));
        if (allBlown) {
            wishMessage.classList.remove('hidden');
            launchConfetti();
            setTimeout(() => {
                candles.forEach(c => c.classList.remove('blown'));
                wishMessage.classList.add('hidden');
            }, 7000);
        }
    });
});

// ====== BIRTHDAY CARD FLIP ======
const bdayCard = document.getElementById('bdayCard');
if (bdayCard) {
    bdayCard.addEventListener('click', () => {
        bdayCard.classList.toggle('flipped');
    });
}

// ====== SCROLL REVEAL ======
function observeReveal() {
    const sections = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    sections.forEach(s => observer.observe(s));
}

// ====== PROGRESS BAR ======
const progressFill = document.getElementById('progressFill');
window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (window.scrollY / total) * 100;
    progressFill.style.width = pct + '%';
});

// ====== FLOATING HEARTS BACKGROUND ======
const canvas = document.getElementById('particleCanvas');
const ctx = canvas?.getContext('2d');
let hearts = [];

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Heart {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 14 + 10;
        this.speedY = Math.random() * 1 + 0.4;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.4 + 0.2;
        this.rotation = (Math.random() - 0.5) * 0.5;
        this.color = Math.random() > 0.5 ? '#ff6b9d' : '#9c5dd1';
    }
    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        if (this.y < -20) this.reset();
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.font = `${this.size}px sans-serif`;
        ctx.fillText('♥', 0, 0);
        ctx.restore();
    }
}

function initParticles() {
    if (!canvas) return;
    resizeCanvas();
    hearts = [];
    const count = window.innerWidth < 768 ? 12 : 25;
    for (let i = 0; i < count; i++) hearts.push(new Heart());
    animateHearts();
}

function animateHearts() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => { h.update(); h.draw(); });
    requestAnimationFrame(animateHearts);
}

window.addEventListener('resize', resizeCanvas);

// ====== CONFETTI BURST ======
function launchConfetti() {
    if (!canvas) return;
    const colors = ['#ff6b9d', '#ffd700', '#9c5dd1', '#ff9a9e', '#fbc2eb', '#ffffff', '#c2185b'];
    const pieces = [];
    const count = 100;

    for (let i = 0; i < count; i++) {
        pieces.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 20 - 6,
            size: Math.random() * 9 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.3,
            life: 1,
        });
    }

    function drawConfetti() {
        pieces.forEach(p => {
            p.vy += 0.3;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.spin;
            p.life -= 0.008;
            if (p.life <= 0) return;

            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.4);
            ctx.restore();
        });

        if (pieces.some(p => p.life > 0)) {
            requestAnimationFrame(drawConfetti);
        }
    }
    drawConfetti();
}

// ====== CLICK = LITTLE HEART BURST ======
document.addEventListener('click', (e) => {
    if (intro.style.display === 'none') {
        spawnClickHeart(e.clientX, e.clientY);
    }
});

function spawnClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 1.4rem;
        pointer-events: none;
        z-index: 999;
        transform: translate(-50%, -50%);
        animation: clickHeartFloat 1s ease-out forwards;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes clickHeartFloat {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -150%) scale(1.8); }
    }
`;
document.head.appendChild(styleSheet);
