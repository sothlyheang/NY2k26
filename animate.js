// const canvas = document.getElementById('canvas');
//         const ctx = canvas.getContext('2d');
//         const clockDisplay = document.getElementById('current-time');
//         const mainUi = document.getElementById('main-ui');
//         const clockSection = document.getElementById('clock-section');
//         const countdownSection = document.getElementById('countdown-section');
//         const countdownDigit = document.getElementById('countdown-digit');
//         const celebrationMsg = document.getElementById('celebration-msg');

//         let width, height, fireworks = [], particles = [];
//         let isCelebrating = false;
//         let countdownStarted = false;
//         let audioCtx;

//         const targetYear = 2026;

//         function init() {
//             resize();
//             window.addEventListener('resize', resize);
//             update();
//         }

//         function resize() {
//             width = canvas.width = window.innerWidth;
//             height = canvas.height = window.innerHeight;
//         }

//         function startApp() {
//             document.getElementById('start-prompt').classList.add('hidden');
//             audioCtx = new (window.AudioContext || window.webkitAudioContext)();
//             init();
//             // Prime the speech engine
//             const silence = new SpeechSynthesisUtterance("");
//             window.speechSynthesis.speak(silence);
//         }

//         function playKick() {
//             const osc = audioCtx.createOscillator();
//             const gain = audioCtx.createGain();
//             osc.connect(gain);
//             gain.connect(audioCtx.destination);
//             osc.type = 'sine';
//             osc.frequency.setValueAtTime(150, audioCtx.currentTime);
//             osc.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
//             gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
//             gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
//             osc.start();
//             osc.stop(audioCtx.currentTime + 0.5);
//         }

//         // Enhanced Shouting/Excited Voice Logic
//         function shout(text, volume = 1, pitch = 1.2, rate = 1.3) {
//             window.speechSynthesis.cancel(); // Stop current speech to stay in sync
//             const utterance = new SpeechSynthesisUtterance(text);
//             utterance.volume = volume;
//             utterance.pitch = pitch;
//             utterance.rate = rate;
            
//             // Pick a bold voice if available
//             const voices = window.speechSynthesis.getVoices();
//             const preferred = voices.find(v => v.name.includes('Google') || v.name.includes('Premium'));
//             if (preferred) utterance.voice = preferred;

//             window.speechSynthesis.speak(utterance);
//         }

//         class Firework {
//             constructor() {
//                 this.x = Math.random() * width;
//                 this.y = height;
//                 this.sx = Math.random() * 4 - 2;
//                 this.sy = Math.random() * -6 - 12;
//                 this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
//                 this.exploded = false;
//             }
//             update() {
//                 this.x += this.sx;
//                 this.y += this.sy;
//                 this.sy += 0.2;
//                 if (this.sy >= 0 && !this.exploded) {
//                     this.exploded = true;
//                     this.explode();
//                 }
//             }
//             explode() {
//                 for (let i = 0; i < 120; i++) {
//                     particles.push(new Particle(this.x, this.y, this.color));
//                 }
//             }
//             draw() {
//                 if (!this.exploded) {
//                     ctx.fillStyle = this.color;
//                     ctx.beginPath();
//                     ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
//                     ctx.fill();
//                 }
//             }
//         }

//         class Particle {
//             constructor(x, y, color) {
//                 this.x = x;
//                 this.y = y;
//                 this.color = color;
//                 const angle = Math.random() * Math.PI * 2;
//                 const speed = Math.random() * 8 + 2;
//                 this.vx = Math.cos(angle) * speed;
//                 this.vy = Math.sin(angle) * speed;
//                 this.alpha = 1;
//                 this.friction = 0.95;
//                 this.gravity = 0.15;
//             }
//             update() {
//                 this.vx *= this.friction;
//                 this.vy *= this.friction;
//                 this.vy += this.gravity;
//                 this.x += this.vx;
//                 this.y += this.vy;
//                 this.alpha -= 0.015;
//             }
//             draw() {
//                 ctx.globalAlpha = this.alpha;
//                 ctx.fillStyle = this.color;
//                 ctx.shadowBlur = 10;
//                 ctx.shadowColor = this.color;
//                 ctx.beginPath();
//                 ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
//                 ctx.fill();
//                 ctx.shadowBlur = 0;
//                 ctx.globalAlpha = 1;
//             }
//         }

//         function update() {
//             ctx.fillStyle = 'rgba(5, 5, 5, 0.25)';
//             ctx.fillRect(0, 0, width, height);

//             const now = new Date();
//             const h = String(now.getHours()).padStart(2, '0');
//             const m = String(now.getMinutes()).padStart(2, '0');
//             const s = String(now.getSeconds()).padStart(2, '0');
            
//             if (!isCelebrating && !countdownStarted) {
//                 clockDisplay.innerText = `${h}:${m}:${s}`;
//             }

//             // Real NYE Trigger Logic
//             const isNYE = (now.getFullYear() === targetYear - 1 && now.getMonth() === 11 && now.getDate() === 31);
//             const isMidnightNear = isNYE && now.getHours() === 23 && now.getMinutes() === 59 && now.getSeconds() >= 50;

//             // DEMO TRIGGER: Trigger every minute at 50 seconds for testing
//             const isDemoTrigger = now.getSeconds() === 50 && !countdownStarted && !isCelebrating;

//             if ((isMidnightNear || isDemoTrigger) && !countdownStarted) {
//                 startCountdown();
//             }

//             if (isCelebrating) {
//                 if (Math.random() < 0.15) fireworks.push(new Firework());
//             }

//             fireworks.forEach((f, i) => {
//                 f.update();
//                 f.draw();
//                 if (f.exploded) fireworks.splice(i, 1);
//             });

//             particles.forEach((p, i) => {
//                 p.update();
//                 p.draw();
//                 if (p.alpha <= 0) particles.splice(i, 1);
//             });

//             requestAnimationFrame(update);
//         }

//         function startCountdown() {
//             countdownStarted = true;
//             clockSection.classList.add('hidden');
//             countdownSection.classList.remove('hidden');
//             mainUi.classList.add('countdown-active');
            
//             let count = 10;
//             const timer = setInterval(() => {
//                 if (count > 0) {
//                     countdownDigit.innerText = count;
//                     playKick();
//                     // Make voice more high-pitched as it gets closer to 1
//                     const pitch = 1.0 + (10 - count) * 0.05;
//                     shout(count.toString(), 1, pitch, 1.4);
//                     count--;
//                 } else {
//                     clearInterval(timer);
//                     triggerNewYear();
//                 }
//             }, 1000);
//         }

//         function triggerNewYear() {
//             isCelebrating = true;
//             countdownSection.classList.add('hidden');
//             mainUi.style.opacity = '0';
//             mainUi.style.transform = 'scale(3)';
            
//             setTimeout(() => {
//                 // mainUi.classList.add('hidden');
//                 celebrationMsg.classList.add('visible');
                
//                 // SHOUTING the final message with excitement
//                 shout("YES!! HAPPY NEW YEAR 2026! WOOOHOOO!! WISH YOU A HAPPY YEAR WITH PROSPERITY!", 1, 1.3, 1.1);
//             }, 500);
//         }