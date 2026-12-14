(function () {
  "use strict";

  const DEFAULT_RECIPIENT = "Someone Special";

  const PRESETS = {
    classic:
      "May your holidays sparkle with moments of love, laughter, and goodwill, and may the year ahead glow with warmth and joy.",
    romantic:
      "All I want this Christmas is more mornings laughing with you, cosy nights by the lights, and a thousand more memories together.",
    family:
      "No matter how many miles lie between us, you are always at the heart of every Christmas memory. Wishing you peace and warmth.",
    friend:
      "Here is to hot cocoa, terrible holiday jumpers, and another year of unforgettable adventures together. Merry Christmas, my friend!",
    cozy:
      "Wrap up warm, pour something sweet, and let the fairy lights chase away the winter chill. Wishing you the cosiest Christmas!"
  };

  const GIFTS = {
    cocoa: {
      icon: "☕",
      badge: "With Spiced Hot Cocoa",
      title: "A Warm Mug of Spiced Cocoa",
      desc: "Topped with toasted marshmallows, cinnamon warmth, and a quiet moment just for you."
    },
    star: {
      icon: "⭐",
      badge: "With a Golden Wish Star",
      title: "A Pocket Full of Starlight",
      desc: "A golden keepsake star to brighten dark winter evenings and guide every wish you make."
    },
    scarf: {
      icon: "🧣",
      badge: "With a Cosy Winter Scarf",
      title: "A Cosy Cashmere Winter Wrap",
      desc: "Woven with warm wishes to keep the winter frost away wherever this season takes you."
    },
    truffles: {
      icon: "🍫",
      badge: "With Holiday Truffles",
      title: "Artisan Holiday Truffle Box",
      desc: "Rich dark chocolate, hazelnut praline, and sweet festive cheer — zero calories, pure joy."
    }
  };

  const SEALS = {
    snowflake: "❄️",
    holly: "🌿",
    heart: "❤️",
    tree: "🎄"
  };

  const THEMES = {
    crimson: {
      frame: ["#fff0bd", "#b77e26", "#eec56d"],
      bg: ["#a1142d", "#570716"],
      border: "rgba(248, 223, 148, 0.45)",
      merry: "#eec56d",
      text: "#f5dec0",
      nameGrad: ["#fff9e2", "#f4cd74", "#c38a2e"],
      pillBg: "rgba(0, 0, 0, 0.28)",
      pillText: "#fff7ea",
      speck: "255, 245, 220"
    },
    winter: {
      frame: ["#ffffff", "#7da6d4", "#cfe7ff"],
      bg: ["#16447a", "#0a1f3d"],
      border: "rgba(207, 231, 255, 0.45)",
      merry: "#cfe7ff",
      text: "#d4e8ff",
      nameGrad: ["#ffffff", "#cfe8ff", "#89b5e6"],
      pillBg: "rgba(4, 16, 36, 0.38)",
      pillText: "#f5faff",
      speck: "230, 245, 255"
    },
    nordic: {
      frame: ["#fff0be", "#aa7b2a", "#e7c26e"],
      bg: ["#164f3a", "#0b2b1f"],
      border: "rgba(231, 194, 110, 0.45)",
      merry: "#e7c26e",
      text: "#e6dcc6",
      nameGrad: ["#fff9e3", "#f1cc75", "#bc8a32"],
      pillBg: "rgba(4, 22, 14, 0.38)",
      pillText: "#fcf6ea",
      speck: "255, 244, 214"
    },
    champagne: {
      frame: ["#f7dfc4", "#8c532c", "#cf9264"],
      bg: ["#fcf4e7", "#ebd9be"],
      border: "rgba(182, 120, 71, 0.42)",
      merry: "#9c5731",
      text: "#5d363b",
      nameGrad: ["#7d3625", "#a85b3b", "#5b2218"],
      pillBg: "rgba(92, 46, 36, 0.12)",
      pillText: "#38171c",
      speck: "182, 120, 71"
    }
  };

  const state = {
    theme: "crimson",
    to: "",
    from: "",
    msg: PRESETS.classic,
    gift: "cocoa",
    seal: "snowflake",
    mode: "studio", // "studio" | "unwrap"
    envelopeOpened: false,
    giftUnwrapped: false
  };

  const $ = (id) => document.getElementById(id);

  const el = {
    body: document.body,
    garland: $("garland"),
    garlandWire: $("garlandWire"),
    snowCanvas: $("snowCanvas"),
    brandLink: $("brandLink"),
    musicBtn: $("musicBtn"),
    musicLabel: $("musicLabel"),
    modeToggleBtn: $("modeToggleBtn"),
    modeToggleLabel: $("modeToggleLabel"),

    studioView: $("studioView"),
    cardStage: $("cardStage"),
    card3d: $("card3d"),
    cardCrestIcon: $("cardCrestIcon"),
    cardToOut: $("cardToOut"),
    cardMsgOut: $("cardMsgOut"),
    cardFromOut: $("cardFromOut"),
    cardGiftIcon: $("cardGiftIcon"),
    cardGiftText: $("cardGiftText"),
    previewUnwrapBtn: $("previewUnwrapBtn"),
    downloadPngBtn: $("downloadPngBtn"),

    toInput: $("toInput"),
    fromInput: $("fromInput"),
    msgInput: $("msgInput"),
    charCount: $("charCount"),
    copyLinkBtn: $("copyLinkBtn"),
    shareBtn: $("shareBtn"),
    statusMsg: $("statusMsg"),

    unwrapView: $("unwrapView"),
    envRecipientName: $("envRecipientName"),
    envSenderLine: $("envSenderLine"),
    envelopeStage: $("envelopeStage"),
    openEnvelopeBtn: $("openEnvelopeBtn"),
    envelope: $("envelope"),
    waxSealIcon: $("waxSealIcon"),
    revealStage: $("revealStage"),
    revealCardStage: $("revealCardStage"),
    bonusGiftBox: $("bonusGiftBox"),
    giftIconPop: $("giftIconPop"),
    giftTitle: $("giftTitle"),
    giftDesc: $("giftDesc"),
    unwrapGiftBtn: $("unwrapGiftBtn"),
    revealDownloadBtn: $("revealDownloadBtn"),
    replyCardBtn: $("replyCardBtn")
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================
     1. GARLAND FAIRY LIGHTS
     ======================================== */
  function buildGarland() {
    const w = el.garland.clientWidth || window.innerWidth;
    const count = Math.max(9, Math.round(w / 52));
    el.garland.querySelectorAll(".g-bulb").forEach((n) => n.remove());
    el.garlandWire.setAttribute("viewBox", `0 0 ${w} 54`);

    const bulbPalette = ["#ffd984", "#ff6b78", "#ffd984", "#7ee3a8", "#ffd984", "#84d2ff"];
    const points = [];
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) * w) / count;
      const y = i % 2 === 0 ? 12 : 22;
      points.push([x, y]);
    }

    let path = "M0,5";
    points.forEach((pt, idx) => {
      const prevX = idx === 0 ? 0 : points[idx - 1][0];
      const cx = (prevX + pt[0]) / 2;
      const cy = pt[1] + 7;
      path += ` Q${cx.toFixed(1)},${cy.toFixed(1)} ${pt[0].toFixed(1)},${pt[1].toFixed(1)}`;
    });
    path += ` Q${((points[points.length - 1][0] + w) / 2).toFixed(1)},14 ${w},5`;

    el.garlandWire.innerHTML = `<path d="${path}" fill="none" stroke="rgba(220, 200, 160, 0.35)" stroke-width="1.6"/>`;

    points.forEach((pt, idx) => {
      const bulb = document.createElement("span");
      const color = bulbPalette[idx % bulbPalette.length];
      bulb.className = "g-bulb";
      bulb.style.left = `${pt[0] - 5}px`;
      bulb.style.top = `${pt[1] - 1}px`;
      bulb.style.background = color;
      bulb.style.color = color;
      bulb.style.animationDelay = `${-((idx * 0.42) % 2.6)}s`;
      el.garland.appendChild(bulb);
    });
  }

  /* ========================================
     2. SNOWFALL & FESTIVE SPARKLE CANVAS
     ======================================== */
  const snowCtx = el.snowCanvas.getContext("2d");
  const flakes = [];
  const bursts = [];
  let viewW = 0;
  let viewH = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    el.snowCanvas.width = Math.floor(viewW * dpr);
    el.snowCanvas.height = Math.floor(viewH * dpr);
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initFlakes() {
    flakes.length = 0;
    const total = viewW < 600 ? 75 : 130;
    for (let i = 0; i < total; i++) {
      const depth = Math.random();
      const radius = 0.9 + depth * 3.1;
      flakes.push({
        x: Math.random() * viewW,
        y: Math.random() * viewH,
        r: radius,
        vy: 0.35 + depth * 0.95,
        phase: Math.random() * Math.PI * 2,
        drift: 0.25 + depth * 0.45,
        alpha: 0.25 + depth * 0.65
      });
    }
  }

  function spawnCelebrationBurst(cx, cy) {
    if (prefersReducedMotion) return;
    const colors = ["#fff0bd", "#eec56d", "#ff6b78", "#84d2ff", "#7ee3a8"];
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25;
      const speed = 2.2 + Math.random() * 5.2;
      bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.8,
        size: 2.5 + Math.random() * 3.5,
        life: 1,
        decay: 0.014 + Math.random() * 0.012,
        color: colors[i % colors.length]
      });
    }
  }

  function renderSnowFrame() {
    snowCtx.clearRect(0, 0, viewW, viewH);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      if (!prefersReducedMotion) {
        f.y += f.vy;
        f.phase += 0.012;
        f.x += Math.sin(f.phase) * f.drift;
        if (f.y > viewH + 8) {
          f.y = -8;
          f.x = Math.random() * viewW;
        }
        if (f.x > viewW + 8) f.x = -8;
        if (f.x < -8) f.x = viewW + 8;
      }
      snowCtx.globalAlpha = f.alpha;
      snowCtx.fillStyle = "#ffffff";
      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fill();
    }

    for (let j = bursts.length - 1; j >= 0; j--) {
      const p = bursts[j];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.09;
      p.vx *= 0.985;
      p.life -= p.decay;
      if (p.life <= 0) {
        bursts.splice(j, 1);
        continue;
      }
      snowCtx.globalAlpha = Math.max(0, p.life);
      snowCtx.fillStyle = p.color;
      snowCtx.beginPath();
      snowCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      snowCtx.fill();
    }

    snowCtx.globalAlpha = 1;
    if (!prefersReducedMotion) {
      requestAnimationFrame(renderSnowFrame);
    }
  }

  /* ========================================
     3. WEB AUDIO MUSIC BOX (ZERO EXTERNAL AUDIO)
     ======================================== */
  const CarolAudio = (function () {
    let ctx = null;
    let playing = false;
    let timerId = null;
    let step = 0;

    // "We Wish You a Merry Christmas" gentle celesta/music-box notes (Hz, beats)
    const melody = [
      [392.0, 1], [523.25, 1], [523.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 0.5],
      [440.0, 1], [440.0, 1], [440.0, 1],
      [587.33, 1], [587.33, 0.5], [659.25, 0.5], [587.33, 0.5], [523.25, 0.5],
      [493.88, 1], [392.0, 1], [392.0, 1],
      [659.25, 1], [659.25, 0.5], [698.46, 0.5], [659.25, 0.5], [587.33, 0.5],
      [523.25, 1], [440.0, 1], [392.0, 0.5], [392.0, 0.5],
      [440.0, 1], [587.33, 1], [493.88, 1],
      [523.25, 2.2]
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, durationSec, volume) {
      const audio = ensureContext();
      if (!audio) return;
      const now = audio.currentTime;

      const osc = audio.createOscillator();
      const overtone = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overGain = audio.createGain();
      overGain.gain.setValueAtTime(0.16, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(audio.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + durationSec + 0.03);
      overtone.stop(now + durationSec + 0.03);
    }

    function scheduleNext() {
      if (!playing) return;
      const [freq, beats] = melody[step % melody.length];
      const ms = beats * 420;
      playTone(freq, Math.min(1.4, ms / 900 + 0.35), 0.065);
      step += 1;
      timerId = window.setTimeout(scheduleNext, ms);
    }

    function toggle() {
      if (playing) {
        stop();
      } else {
        start();
      }
      return playing;
    }

    function start() {
      if (playing) return;
      if (!ensureContext()) return;
      playing = true;
      step = 0;
      scheduleNext();
      updateMusicButton(true);
    }

    function stop() {
      playing = false;
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      updateMusicButton(false);
    }

    function playSparkleChime() {
      if (!ensureContext()) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        window.setTimeout(() => playTone(freq, 0.8, 0.055), idx * 75);
      });
    }

    return { toggle, start, stop, playSparkleChime, isPlaying: () => playing };
  })();

  function updateMusicButton(isPlaying) {
    el.musicBtn.setAttribute("aria-pressed", String(isPlaying));
    el.musicBtn.classList.toggle("is-playing", isPlaying);
    el.musicLabel.textContent = isPlaying ? "Music On" : "Music Off";
  }

  /* ========================================
     4. STATE SYNC & RENDERING
     ======================================== */
  function recipientText() {
    return state.to.trim() || DEFAULT_RECIPIENT;
  }

  function senderText() {
    return state.from.trim();
  }

  function messageText() {
    return state.msg.trim() || PRESETS.classic;
  }

  function setActiveButtons(selector, attr, activeValue) {
    document.querySelectorAll(selector).forEach((btn) => {
      const match = btn.getAttribute(attr) === activeValue;
      btn.classList.toggle("is-active", match);
      if (btn.getAttribute("role") === "radio") {
        btn.setAttribute("aria-checked", String(match));
      }
    });
  }

  function renderState(animateName) {
    el.body.setAttribute("data-theme", state.theme);

    const toName = recipientText();
    const fromName = senderText();
    const wish = messageText();
    const gift = GIFTS[state.gift] || GIFTS.cocoa;
    const sealIcon = SEALS[state.seal] || SEALS.snowflake;

    // Live 3D Card
    el.cardCrestIcon.textContent = sealIcon;
    el.cardToOut.textContent = toName;
    if (animateName && !prefersReducedMotion) {
      el.cardToOut.classList.remove("pop");
      void el.cardToOut.offsetWidth;
      el.cardToOut.classList.add("pop");
    }
    el.cardMsgOut.textContent = wish;
    el.cardFromOut.textContent = fromName ? `With love, ${fromName}` : "";
    el.cardGiftIcon.textContent = gift.icon;
    el.cardGiftText.textContent = gift.badge;

    // Envelope & Unwrap Stage
    el.envRecipientName.textContent = toName;
    el.envSenderLine.textContent = fromName
      ? `Sent with warmth and holiday cheer by ${fromName}`
      : "Sent with warmth and holiday cheer";
    el.waxSealIcon.textContent = sealIcon;

    el.giftIconPop.textContent = gift.icon;
    el.giftTitle.textContent = gift.title;
    el.giftDesc.textContent = gift.desc;

    // Studio Inputs Sync
    if (el.toInput.value !== state.to) el.toInput.value = state.to;
    if (el.fromInput.value !== state.from) el.fromInput.value = state.from;
    if (el.msgInput.value !== state.msg) el.msgInput.value = state.msg;
    el.charCount.textContent = `${state.msg.length} / 220`;

    setActiveButtons(".swatch-btn", "data-theme-pick", state.theme);
    setActiveButtons("#giftPicker .opt-btn", "data-gift", state.gift);
    setActiveButtons("#sealPicker .opt-btn", "data-seal", state.seal);

    // Highlight matching preset chip if message matches
    document.querySelectorAll(".chip-btn").forEach((chip) => {
      const key = chip.getAttribute("data-preset");
      chip.classList.toggle("is-active", PRESETS[key] === state.msg);
    });
  }

  /* ========================================
     5. MODE SWITCHING (STUDIO <-> UNWRAP)
     ======================================== */
  function setMode(mode) {
    state.mode = mode;
    const isUnwrap = mode === "unwrap";

    el.studioView.hidden = isUnwrap;
    el.unwrapView.hidden = !isUnwrap;
    el.modeToggleLabel.textContent = isUnwrap ? "Create a Card" : "Preview Gift";

    if (isUnwrap) {
      state.envelopeOpened = false;
      state.giftUnwrapped = false;
      el.envelope.classList.remove("is-open");
      el.envelopeStage.hidden = false;
      el.revealStage.hidden = true;
      el.bonusGiftBox.classList.remove("is-unwrapped");
      el.unwrapGiftBtn.hidden = false;
      el.unwrapGiftBtn.textContent = "🎁 Unwrap Keepsake";
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else {
      el.cardStage.appendChild(el.card3d);
      resetCardTilt();
    }
  }

  function openEnvelope() {
    if (state.envelopeOpened) return;
    state.envelopeOpened = true;
    el.envelope.classList.add("is-open");
    CarolAudio.playSparkleChime();

    const rect = el.envelope.getBoundingClientRect();
    spawnCelebrationBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

    window.setTimeout(() => {
      el.envelopeStage.hidden = true;
      el.revealStage.hidden = false;
      el.revealCardStage.appendChild(el.card3d);
      resetCardTilt();
    }, prefersReducedMotion ? 50 : 780);
  }

  function unwrapBonusGift() {
    if (state.giftUnwrapped) return;
    state.giftUnwrapped = true;
    el.bonusGiftBox.classList.add("is-unwrapped");
    el.unwrapGiftBtn.hidden = true;
    CarolAudio.playSparkleChime();

    const rect = el.bonusGiftBox.getBoundingClientRect();
    spawnCelebrationBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.42);
  }

  /* ========================================
     6. 3D CARD TILT (MOUSE + TOUCH)
     ======================================== */
  function handleStagePointer(stageEl, clientX, clientY) {
    if (prefersReducedMotion) return;
    const rect = stageEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ry = ((clientX - rect.left) / rect.width - 0.5) * 14;
    const rx = -((clientY - rect.top) / rect.height - 0.5) * 14;
    el.card3d.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.card3d.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
  }

  function resetCardTilt() {
    el.card3d.style.setProperty("--rx", "0deg");
    el.card3d.style.setProperty("--ry", "0deg");
  }

  function bindTiltEvents(stageEl) {
    stageEl.addEventListener("mousemove", (e) => handleStagePointer(stageEl, e.clientX, e.clientY));
    stageEl.addEventListener("mouseleave", resetCardTilt);
    stageEl.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          handleStagePointer(stageEl, e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    stageEl.addEventListener("touchend", resetCardTilt);
  }

  /* ========================================
     7. URL SERIALIZATION (SHAREABLE GIFT LINKS)
     ======================================== */
  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    const params = url.searchParams;
    params.set("open", "1");
    if (state.to.trim()) params.set("to", state.to.trim());
    if (state.from.trim()) params.set("from", state.from.trim());
    if (messageText() !== PRESETS.classic) params.set("msg", messageText());
    if (state.theme !== "crimson") params.set("t", state.theme);
    if (state.gift !== "cocoa") params.set("g", state.gift);
    if (state.seal !== "snowflake") params.set("s", state.seal);
    return url.toString();
  }

  function hydrateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const hasGiftParams =
      params.has("open") ||
      params.has("to") ||
      params.has("from") ||
      params.has("msg") ||
      params.has("t") ||
      params.has("g") ||
      params.has("s");

    if (params.has("to")) state.to = params.get("to").slice(0, 32);
    if (params.has("from")) state.from = params.get("from").slice(0, 32);
    if (params.has("msg")) state.msg = params.get("msg").slice(0, 220);
    if (params.has("t") && THEMES[params.get("t")]) state.theme = params.get("t");
    if (params.has("g") && GIFTS[params.get("g")]) state.gift = params.get("g");
    if (params.has("s") && SEALS[params.get("s")]) state.seal = params.get("s");

    renderState(false);
    if (hasGiftParams) {
      setMode("unwrap");
    }
  }

  /* ========================================
     8. HIGH-RES PNG CARD RENDER & SHARE
     ======================================== */
  function drawWrappedLines(ctx, text, x, startY, maxWidth, lineHeight) {
    const paragraphs = text.split(/\r?\n/);
    let y = startY;
    paragraphs.forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (!words.length) {
        y += lineHeight * 0.6;
        return;
      }
      let line = "";
      words.forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (ctx.measureText(candidate).width > maxWidth && line) {
          ctx.fillText(line, x, y);
          line = word;
          y += lineHeight;
        } else {
          line = candidate;
        }
      });
      if (line) {
        ctx.fillText(line, x, y);
        y += lineHeight;
      }
    });
    return y;
  }

  function drawCardCanvas() {
    const W = 1200;
    const H = 1500;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const g = canvas.getContext("2d");
    const theme = THEMES[state.theme] || THEMES.crimson;
    const gift = GIFTS[state.gift] || GIFTS.cocoa;
    const sealIcon = SEALS[state.seal] || SEALS.snowflake;

    // Metallic Frame
    const frameGrad = g.createLinearGradient(0, 0, W, H);
    frameGrad.addColorStop(0, theme.frame[0]);
    frameGrad.addColorStop(0.5, theme.frame[1]);
    frameGrad.addColorStop(1, theme.frame[2]);
    g.fillStyle = frameGrad;
    g.fillRect(0, 0, W, H);

    // Card Surface
    const bgGrad = g.createRadialGradient(W / 2, 160, 60, W / 2, 500, 1180);
    bgGrad.addColorStop(0, theme.bg[0]);
    bgGrad.addColorStop(1, theme.bg[1]);
    g.fillStyle = bgGrad;
    g.fillRect(42, 42, W - 84, H - 84);

    // Inner Hairline Border
    g.strokeStyle = theme.border;
    g.lineWidth = 3;
    g.strokeRect(72, 72, W - 144, H - 144);

    // Subtle Starlight / Snow Specks
    for (let i = 0; i < 85; i++) {
      const alpha = (0.14 + Math.random() * 0.45).toFixed(2);
      g.fillStyle = `rgba(${theme.speck}, ${alpha})`;
      g.beginPath();
      g.arc(90 + Math.random() * (W - 180), 90 + Math.random() * (H - 180), 1.2 + Math.random() * 2.8, 0, Math.PI * 2);
      g.fill();
    }

    // Crest Line & Emblem
    g.strokeStyle = theme.border;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(320, 185);
    g.lineTo(540, 185);
    g.moveTo(660, 185);
    g.lineTo(880, 185);
    g.stroke();

    g.textAlign = "center";
    g.font = "56px sans-serif";
    g.fillText(sealIcon, W / 2, 204);

    // Merry Christmas Heading
    g.fillStyle = theme.merry;
    g.font = '126px "Great Vibes", Georgia, cursive';
    g.fillText("Merry Christmas", W / 2, 340);

    // Salutation
    g.fillStyle = theme.text;
    g.font = 'italic 52px "Cormorant Garamond", Georgia, serif';
    g.fillText("Dearest", W / 2, 455);

    // Recipient Name (auto-fit)
    const nameGrad = g.createLinearGradient(0, 485, 0, 665);
    nameGrad.addColorStop(0, theme.nameGrad[0]);
    nameGrad.addColorStop(0.55, theme.nameGrad[1]);
    nameGrad.addColorStop(1, theme.nameGrad[2]);
    g.fillStyle = nameGrad;

    const toName = recipientText();
    let fontSize = 185;
    do {
      g.font = `${fontSize}px "Great Vibes", Georgia, cursive`;
      fontSize -= 8;
    } while (g.measureText(toName).width > 940 && fontSize > 64);
    g.fillText(toName, W / 2, 620);

    // Heartfelt Wish
    g.fillStyle = theme.text;
    g.font = '500 46px "Cormorant Garamond", Georgia, serif';
    const endY = drawWrappedLines(g, messageText(), W / 2, 770, 880, 66);

    // Sender
    const fromName = senderText();
    if (fromName) {
      g.fillStyle = theme.merry;
      g.font = '84px "Great Vibes", Georgia, cursive';
      g.fillText(`With love, ${fromName}`, W / 2, Math.min(endY + 92, 1210));
    }

    // Bottom Virtual Gift Pill
    const pillLabel = `${gift.icon}  ${gift.badge}`;
    g.font = '600 32px "Plus Jakarta Sans", system-ui, sans-serif';
    const pillWidth = Math.min(760, g.measureText(pillLabel).width + 96);
    const pillX = (W - pillWidth) / 2;
    const pillY = 1285;
    const pillH = 74;

    g.fillStyle = theme.pillBg;
    g.beginPath();
    if (typeof g.roundRect === "function") {
      g.roundRect(pillX, pillY, pillWidth, pillH, 37);
    } else {
      const r = 37;
      g.moveTo(pillX + r, pillY);
      g.lineTo(pillX + pillWidth - r, pillY);
      g.quadraticCurveTo(pillX + pillWidth, pillY, pillX + pillWidth, pillY + r);
      g.lineTo(pillX + pillWidth, pillY + pillH - r);
      g.quadraticCurveTo(pillX + pillWidth, pillY + pillH, pillX + pillWidth - r, pillY + pillH);
      g.lineTo(pillX + r, pillY + pillH);
      g.quadraticCurveTo(pillX, pillY + pillH, pillX, pillY + pillH - r);
      g.lineTo(pillX, pillY + r);
      g.quadraticCurveTo(pillX, pillY, pillX + r, pillY);
      g.closePath();
    }
    g.fill();
    g.strokeStyle = theme.border;
    g.lineWidth = 2;
    g.stroke();

    g.fillStyle = theme.pillText;
    g.fillText(pillLabel, W / 2, pillY + 48);

    return canvas;
  }

  function loadExportFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('120px "Great Vibes"'),
      document.fonts.load('48px "Cormorant Garamond"'),
      document.fonts.load('600 32px "Plus Jakarta Sans"')
    ]).catch(() => {});
  }

  function setStatus(text) {
    el.statusMsg.textContent = text;
  }

  function downloadCardPng() {
    setStatus("Creating your high-res keepsake card...");
    loadExportFonts().then(() => {
      const canvas = drawCardCanvas();
      canvas.toBlob((blob) => {
        if (!blob) {
          setStatus("Could not generate image. Please try again.");
          return;
        }
        const slug = recipientText().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "special";
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `christmas-card-${slug}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        setStatus("Card image saved! Ready to send.");
      }, "image/png");
    });
  }

  function copyPersonalizedLink() {
    const shareUrl = buildShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => {
          setStatus("Personalised gift link copied! Send it to your loved one.");
        })
        .catch(() => fallbackCopy(shareUrl));
    } else {
      fallbackCopy(shareUrl);
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      setStatus("Personalised gift link copied! Send it to your loved one.");
    } catch (_err) {
      setStatus("Copy failed — please copy the address bar URL.");
    }
    temp.remove();
  }

  function sharePersonalizedCard() {
    const shareUrl = buildShareUrl();
    const title = `A Christmas Gift Card for ${recipientText()}`;
    const text = `🎄 Merry Christmas, ${recipientText()}! Open your wax-sealed holiday card here:`;

    if (navigator.share) {
      navigator
        .share({ title, text, url: shareUrl })
        .then(() => setStatus("Shared successfully!"))
        .catch((err) => {
          if (err && err.name !== "AbortError") {
            copyPersonalizedLink();
          }
        });
    } else {
      copyPersonalizedLink();
    }
  }

  /* ========================================
     9. EVENT LISTENERS & INIT
     ======================================== */
  function bindEvents() {
    window.addEventListener("resize", () => {
      buildGarland();
      resizeCanvas();
    });

    el.musicBtn.addEventListener("click", () => CarolAudio.toggle());

    el.modeToggleBtn.addEventListener("click", () => {
      setMode(state.mode === "studio" ? "unwrap" : "studio");
    });

    el.brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (window.location.search) {
        window.history.replaceState({}, "", window.location.pathname);
      }
      setMode("studio");
    });

    el.previewUnwrapBtn.addEventListener("click", () => setMode("unwrap"));
    el.openEnvelopeBtn.addEventListener("click", openEnvelope);
    el.unwrapGiftBtn.addEventListener("click", unwrapBonusGift);

    el.downloadPngBtn.addEventListener("click", downloadCardPng);
    el.revealDownloadBtn.addEventListener("click", downloadCardPng);

    el.replyCardBtn.addEventListener("click", () => {
      const oldTo = state.to;
      const oldFrom = state.from;
      state.to = oldFrom;
      state.from = oldTo;
      state.msg = PRESETS.classic;
      if (window.location.search) {
        window.history.replaceState({}, "", window.location.pathname);
      }
      renderState(true);
      setMode("studio");
      setStatus("Ready to send a Christmas card back!");
      el.msgInput.focus();
    });

    el.toInput.addEventListener("input", () => {
      state.to = el.toInput.value;
      renderState(true);
    });

    el.fromInput.addEventListener("input", () => {
      state.from = el.fromInput.value;
      renderState(false);
    });

    el.msgInput.addEventListener("input", () => {
      state.msg = el.msgInput.value;
      renderState(false);
    });

    document.querySelectorAll(".swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.getAttribute("data-theme-pick");
        if (THEMES[picked]) {
          state.theme = picked;
          renderState(false);
        }
      });
    });

    document.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-preset");
        if (PRESETS[key]) {
          state.msg = PRESETS[key];
          renderState(false);
        }
      });
    });

    document.querySelectorAll("#giftPicker .opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-gift");
        if (GIFTS[key]) {
          state.gift = key;
          renderState(false);
        }
      });
    });

    document.querySelectorAll("#sealPicker .opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-seal");
        if (SEALS[key]) {
          state.seal = key;
          renderState(false);
        }
      });
    });

    el.copyLinkBtn.addEventListener("click", copyPersonalizedLink);
    el.shareBtn.addEventListener("click", sharePersonalizedCard);

    bindTiltEvents(el.cardStage);
    bindTiltEvents(el.revealCardStage);
  }

  buildGarland();
  resizeCanvas();
  initFlakes();
  renderSnowFrame();
  bindEvents();
  hydrateFromUrl();
})();
