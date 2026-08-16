(() => {
  "use strict";

  /* ============================================
     SCREEN NAVIGATION
     ============================================ */
  const screens = Array.from(document.querySelectorAll(".screen"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const progressCurrent = document.getElementById("progress-current");
  let current = 1;

  function goTo(n) {
    if (n === current) return;
    const from = screens[current - 1];
    const to = screens[n - 1];

    from.classList.add("leaving");
    from.classList.remove("active");

    requestAnimationFrame(() => {
      to.classList.add("active");
      setTimeout(() => from.classList.remove("leaving"), 650);
    });

    dots.forEach((d) => d.classList.toggle("active", Number(d.dataset.dot) === n));
    progressCurrent.textContent = String(n);
    current = n;

    if (n === 2) startTypewriter();
    if (n === 4) launchConfettiBurst();
  }

  document.querySelectorAll(".next-btn").forEach((btn) => {
    btn.addEventListener("click", () => goTo(Number(btn.dataset.next)));
  });

  /* ============================================
     SCREEN 2 — sequential line reveal
     ============================================ */
  let typewriterStarted = false;
  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    const lines = Array.from(document.querySelectorAll(".type-line"));
    const revealBtn = document.querySelector('.next-btn[data-next="3"]');
    lines.forEach((line, i) => {
      setTimeout(() => {
        line.classList.add("shown");
        if (i === lines.length - 1) {
          setTimeout(() => revealBtn.classList.add("shown"), 400);
        }
      }, i * 550);
    });
  }

  /* ============================================
     STAR FIELD (twinkling, subtle drift)
     ============================================ */
  const starCanvas = document.getElementById("stars");
  const starCtx = starCanvas.getContext("2d");
  let stars = [];

  function resizeStars() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    const count = Math.round((window.innerWidth * window.innerHeight) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height * 0.75,
      r: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.005,
    }));
  }

  function drawStars(t) {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    for (const s of stars) {
      const twinkle = (Math.sin(t * s.speed + s.phase) + 1) / 2;
      starCtx.globalAlpha = 0.25 + twinkle * 0.75;
      starCtx.fillStyle = "#fff6d8";
      starCtx.beginPath();
      starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starCtx.fill();
    }
    starCtx.globalAlpha = 1;
    requestAnimationFrame(drawStars);
  }

  resizeStars();
  window.addEventListener("resize", resizeStars);
  requestAnimationFrame(drawStars);

  /* ============================================
     CONFETTI (lightweight canvas particle burst)
     ============================================ */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  let confettiParticles = [];
  const CONFETTI_COLORS = ["#f4d35e", "#4fb0ae", "#ff8c61", "#fbf6e9", "#2a4b8d"];

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener("resize", resizeConfetti);

  function spawnConfetti(originX, originY, count = 60) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI - Math.PI; // upward-biased spread
      const speed = Math.random() * 6 + 3;
      confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
        vy: -Math.abs(Math.sin(angle) * speed) - 4,
        size: Math.random() * 6 + 4,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        life: 0,
        maxLife: 90 + Math.random() * 40,
      });
    }
  }

  function launchConfettiBurst() {
    spawnConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 90);
  }

  function tickConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles = confettiParticles.filter((p) => p.life < p.maxLife);
    for (const p of confettiParticles) {
      p.vy += 0.18; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.life++;
      const fade = 1 - p.life / p.maxLife;
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.globalAlpha = Math.max(fade, 0);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      confettiCtx.restore();
    }
    requestAnimationFrame(tickConfetti);
  }
  requestAnimationFrame(tickConfetti);

  /* ============================================
     SCREEN 3 — GIFT BOX INTERACTION
     ============================================ */
  const gift = document.getElementById("gift");
  const giftCaption = document.getElementById("giftCaption");
  let giftOpened = false;

  function spawnSparkles(el) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 14; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 70;
      sparkle.style.setProperty("--sx", `${Math.cos(angle) * dist}px`);
      sparkle.style.setProperty("--sy", `${Math.sin(angle) * dist}px`);
      sparkle.style.left = `${cx}px`;
      sparkle.style.top = `${cy}px`;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 950);
    }
  }

  gift.addEventListener("click", () => {
    if (giftOpened) return;
    giftOpened = true;
    gift.classList.add("shake");

    setTimeout(() => {
      gift.classList.remove("shake");
      gift.classList.add("opened");
      spawnSparkles(gift);
      spawnConfetti(
        gift.getBoundingClientRect().left + gift.offsetWidth / 2,
        gift.getBoundingClientRect().top,
        50
      );
      giftCaption.textContent = "✨ Yay! ✨";
      startMusic();

      setTimeout(() => goTo(4), 1100);
    }, 500);
  });

  /* ============================================
     MUSIC — procedural "happy birthday"-style
     melody via Web Audio API (no external files,
     no copyrighted recording).
     ============================================ */
  let audioCtx = null;
  let musicPlaying = false;
  let musicMuted = false;
  let melodyTimeouts = [];
  const musicBtn = document.getElementById("musicBtn");

  // A cheerful original melody (not the copyrighted "Happy Birthday" tune),
  // simple major-scale phrase, loops gently.
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, E5: 659.25,
  };
  const MELODY = [
    ["C4", 0.28], ["E4", 0.28], ["G4", 0.28], ["C5", 0.42],
    ["G4", 0.28], ["E4", 0.28], ["C4", 0.42],
    ["D4", 0.28], ["F4", 0.28], ["A4", 0.28], ["C5", 0.56],
    ["B4", 0.28], ["G4", 0.28], ["E4", 0.42],
    ["C4", 0.28], ["E4", 0.28], ["G4", 0.28], ["C5", 0.28], ["E5", 0.7],
  ];

  function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  function playNote(freq, startTime, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.18, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  function scheduleMelodyLoop() {
    if (musicMuted) return;
    ensureAudio();
    let t = audioCtx.currentTime + 0.1;
    let totalDur = 0;
    for (const [note, dur] of MELODY) {
      playNote(NOTES[note], t, dur * 0.95);
      t += dur;
      totalDur += dur;
    }
    const loopTimeout = setTimeout(scheduleMelodyLoop, totalDur * 1000 + 500);
    melodyTimeouts.push(loopTimeout);
  }

  function startMusic() {
    if (musicPlaying) return;
    ensureAudio();
    if (audioCtx.state === "suspended") audioCtx.resume();
    musicPlaying = true;
    musicMuted = false;
    musicBtn.textContent = "🔊";
    scheduleMelodyLoop();
  }

  function stopMusic() {
    musicMuted = true;
    melodyTimeouts.forEach(clearTimeout);
    melodyTimeouts = [];
    musicBtn.textContent = "🔇";
  }

  musicBtn.addEventListener("click", () => {
    if (!musicPlaying) {
      startMusic();
      return;
    }
    if (musicMuted) {
      musicMuted = false;
      musicBtn.textContent = "🔊";
      scheduleMelodyLoop();
    } else {
      stopMusic();
    }
  });
})();
