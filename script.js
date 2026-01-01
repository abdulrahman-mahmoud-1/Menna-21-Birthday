// --- 1. STARFIELD ENGINE ---
function createStars() {
    const field = document.getElementById('starfield');
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 3 + 'px';
        star.style.width = size;
        star.style.height = size;
        star.style.top = Math.random() * 100 + 'vh';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
        field.appendChild(star);
    }
}
createStars();

// --- 2. PAGE NAVIGATION ---
function showPage(num) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    const target = document.getElementById(`page-${num}`);
    target.classList.remove('hidden');

    if (num >= 2) document.getElementById('bunting').style.opacity = "1";
    if (num === 4) initBalloons();
}

// --- 3. COUNTDOWN ---
let count = 3;
const countInt = setInterval(() => {
    count--;
    if (count >= 0) {
        document.getElementById('countdown-number').innerText = count;
    } else {
        clearInterval(countInt);
        showPage(2);
    }
}, 1200);

// --- 4. CELEBRATION EFFECTS ---
function lightCandle() {
    document.getElementById('flame').classList.remove('hidden');
    document.getElementById('hbd-text').classList.remove('hidden');
    document.getElementById('light-btn').innerText = "The world is brighter now! ✨";

    // Auto Confetti Burst
    for (let i = 0; i < 50; i++) {
        createConfetti();
    }

    setTimeout(() => showPage(4), 3000);
}

function createConfetti() {
    const c = document.createElement('div');
    c.style.position = 'fixed';
    c.style.width = '10px';
    c.style.height = '10px';
    c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    c.style.left = '50%';
    c.style.top = '50%';
    c.style.zIndex = '200';
    c.style.borderRadius = '50%';
    document.body.appendChild(c);

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 10 + 5;
    let x = 0; let y = 0;
    let opacity = 1;

    const move = setInterval(() => {
        x += Math.cos(angle) * velocity;
        y += Math.sin(angle) * velocity;
        c.style.transform = `translate(${x}px, ${y}px)`;
        opacity -= 0.02;
        c.style.opacity = opacity;
        if (opacity <= 0) {
            clearInterval(move);
            c.remove();
        }
    }, 16);
}

// --- 5. BALLOON POP ENGINE: DYNAMIC MOVEMENT & POSITIONING ---

// Feel free to edit these words or add more!
const words = ["Incredible", "Radiant", "Beautiful", "Queen", "Magical", "My Angel", "Brilliant", "Irreplaceable", "Amazing", "Lovely"];
const colors = ["#ff00de", "#03e9f4", "#ffff4d", "#ff4d4d", "#9d00ff", "#00ffcc", "#ffb84d", "#4dff88", "#ff4da6", "#4d79ff"];

function initBalloons() {
    const cluster = document.getElementById('balloon-cluster');
    cluster.innerHTML = ""; // Clears existing balloons
    let popped = 0;
    const totalBalloons = 10;

    for (let i = 0; i < totalBalloons; i++) {
        const b = document.createElement('div');
        b.className = 'balloon';
        b.style.backgroundColor = colors[i % colors.length];

        // Random starting positions within the cluster area
        b.style.left = Math.random() * 80 + '%';
        b.style.top = Math.random() * 60 + '%';

        // Set movement variables for the CSS animation
        b.style.setProperty('--float-speed', (Math.random() * 2 + 2) + 's');
        b.style.setProperty('--drift-x', (Math.random() * 50 - 25) + 'px');
        b.style.setProperty('--drift-y', (Math.random() * 50 - 25) + 'px');

        b.onclick = function (e) {
            // Check if balloon is already popped to prevent double-clicking
            if (!this.classList.contains('popped')) {
                this.classList.add('popped');
                popped++;

                // Get the exact location where the balloon is on the screen right now
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                // 1. Create the word at the balloon's center
                createWordAtLocation(words[i % words.length], centerX, centerY);

                // 2. Create the "Pop" confetti effect at the center
                createConfettiAt(centerX, centerY);

                // Show the "Next" button once all balloons are gone
                if (popped === totalBalloons) {
                    setTimeout(() => {
                        const nextBtn = document.getElementById('next-to-card');
                        nextBtn.classList.remove('hidden');
                        nextBtn.style.display = "block"; // Ensure it is visible
                    }, 1000);
                }
            }
        };
        cluster.appendChild(b);
    }
}

// HELPER: Places the text exactly where the balloon vanished
function createWordAtLocation(text, x, y) {
    const wordEl = document.createElement('div');
    wordEl.className = 'popped-word'; // Make sure this matches your CSS class name
    wordEl.innerText = text;

    // Position the word exactly
    wordEl.style.left = x + 'px';
    wordEl.style.top = y + 'px';

    document.body.appendChild(wordEl);

    // Automatically remove word after animation is done (2.5 seconds)
    setTimeout(() => wordEl.remove(), 2500);
}

// HELPER: Small burst effect at the click point
function createConfettiAt(x, y) {
    for (let i = 0; i < 12; i++) {
        const c = document.createElement('div');
        c.style.position = 'fixed';
        c.style.width = '7px';
        c.style.height = '7px';
        c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        c.style.left = x + 'px';
        c.style.top = y + 'px';
        c.style.borderRadius = '50%';
        c.style.zIndex = '10000';
        document.body.appendChild(c);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 8 + 4;
        let curX = 0, curY = 0, op = 1;

        const move = setInterval(() => {
            curX += Math.cos(angle) * velocity;
            curY += Math.sin(angle) * velocity;
            c.style.transform = `translate(${curX}px, ${curY}px)`;
            op -= 0.03;
            c.style.opacity = op;
            if (op <= 0) { clearInterval(move); c.remove(); }
        }, 16);
    }
}

// --- 6. TYPEWRITER CARD ENGINE ---
const message = `Happy Birthday, Princess 👑! 

You deserve all the happiness, love, and smiles in the world today. You have this special way of making everything around you brighter.

Your kindness and the way you treat me remind me every day how lucky I am to have you. 

Keep shining and being amazing. I'm so lucky to know you! 

With all my love, 
Me ❤️


Happy Birthday, Menna 🎂✨
Today isn’t just the day you were born…

it’s the day my world gained meaning without knowing it yet.
Menna, you are not just someone I love —

you are the place my heart feels calm,
the smile that fixes my hardest days,
and the warmth I never knew I needed until you entered my life.

Every moment with you feels special,
every word from you feels honest,
and every look from you reminds me how lucky I am to call you mine.

Your kindness isn’t loud, but it’s powerful.
The way you care for me, understand me, and stand by me
makes me feel seen, loved, and safe in a way no one else ever has.

On your 21st birthday, I want you to know this:
you are deeply loved, endlessly appreciated,
and incredibly important to my heart.

I don’t wish you a perfect life —
I wish you a life where you always feel loved,
supported, and proud of who you are…
and I hope I get to be part of that journey with you.

Thank you for being you, Menna.
Thank you for choosing me.
And thank you for being the most beautiful chapter in my story.

Happy Birthday, my love 🤍🎉`;

function openCard() {
    document.getElementById('card-body').classList.add('open-card');
    setTimeout(typeWriter, 1000);
}

let charIdx = 0;
function typeWriter() {
    if (charIdx < message.length) {
        const container = document.getElementById('letter-content');
        const char = message.charAt(charIdx);
        container.innerHTML += char === '\n' ? '<br>' : char;
        charIdx++;
        container.scrollTop = container.scrollHeight; // Auto-scroll as it types
        setTimeout(typeWriter, 40);
    }
}

