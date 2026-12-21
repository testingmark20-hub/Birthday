(() => {
  const cfg = window.BIRTHDAY_CONFIG || {};
  const PAGE_ORDER = ["cover", "candles", "accept", "choose"];
  let currentPage = "cover";
  let candlesBlown = false;

  // ---------- 1. Populate Content from config.js ----------
  function initContent() {
    if (cfg.pageTitle) document.title = cfg.pageTitle;

    // Cover
    setText("cover-badge", cfg.cover?.badgeText || "MY FAVORITE");
    setText("cover-caption", cfg.cover?.heroCaption || "always my favorite view");
    setText("cover-recipient", cfg.recipientName || "You");
    setText("cover-next-hint", cfg.cover?.nextHint || "Tap to begin →");
    setPhoto("cover-hero-img", cfg.cover?.heroPhoto);

    // Candles
    setText("candles-title", cfg.candles?.titleBefore || "Blow out the Candles !!!");
    setText("candles-hint", cfg.candles?.hintBefore || "Click on the cake");
    setText("candles-next-btn", cfg.candles?.nextButton || "Open your surprise →");

    // Accept
    setText("accept-title", cfg.accept?.question || "Accept your gifts?");
    setText("accept-yes-btn", cfg.accept?.yesLabel || "YES");
    setText("accept-no-btn", cfg.accept?.noLabel || "NO");
    setText("try-again-ok-btn", cfg.accept?.tryAgainButton || "OKAY");

    // Choose
    setText("choose-title", cfg.chooseGift?.title || "Yay! Choose your gift");
    const gifts = cfg.chooseGift?.gifts || [];
    if (gifts[0]) setText("gift-label-1", gifts[0].label);
    if (gifts[1]) setText("gift-label-2", gifts[1].label);
    if (gifts[2]) setText("gift-label-3", gifts[2].label);

    // Letter
    setText("letter-salutation", cfg.letter?.salutation);
    setText("letter-closing", cfg.letter?.closing);
    setText("letter-signature", cfg.letter?.signature);
    const letterBody = document.getElementById("letter-body");
    if (letterBody && Array.isArray(cfg.letter?.paragraphs)) {
      letterBody.innerHTML = cfg.letter.paragraphs
        .map((p, idx) => `<p class="reveal-line" style="--line-index: ${idx + 1}">${escapeHtml(p)}</p>`)
        .join("");
    }
    const letterPhotos = cfg.letter?.photos || [];
    if (letterPhotos[0]) {
      setPhoto("letter-photo-1", letterPhotos[0].src);
      setText("letter-cap-1", letterPhotos[0].caption);
    }
    if (letterPhotos[1]) {
      setPhoto("letter-photo-2", letterPhotos[1].src);
      setText("letter-cap-2", letterPhotos[1].caption);
    }

    // Flowers
    setText("flowers-title", cfg.flowers?.title);
    setText("flowers-subtitle", cfg.flowers?.subtitle);
    const filmstrip = document.getElementById("filmstrip-list");
    if (filmstrip && Array.isArray(cfg.flowers?.filmstripPhotos)) {
      filmstrip.innerHTML = cfg.flowers.filmstripPhotos
        .map(
          (item, i) => `
          <div class="film-frame">
            <div class="photo-slot is-missing">
              <img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.caption || `Photo ${i + 1}`)}" />
              <div class="photo-placeholder">
                <span class="ph-icon">🎞️</span>
                <span class="ph-text">${escapeHtml(item.src.split("/").pop())}</span>
              </div>
            </div>
          </div>`
        )
        .join("");
      attachPhotoHandlers(filmstrip);
    }

    // Scrapbook
    if (cfg.birthdayDate) {
      setText("cal-month", `${cfg.birthdayDate.monthName} ${cfg.birthdayDate.year}`);
      setText("cal-day", String(cfg.birthdayDate.day));
    }
    setText("scrap-stamp", cfg.scrapbook?.stampTitle);
    setText("scrap-quote", `“${cfg.scrapbook?.quote || ""}”`);
    setText("journal-heading", cfg.scrapbook?.journalHeading);
    setText("journal-sign", `— ${cfg.senderName || "With love"} ♥`);

    const journalBody = document.getElementById("journal-body");
    if (journalBody && Array.isArray(cfg.scrapbook?.journalParagraphs)) {
      journalBody.innerHTML = cfg.scrapbook.journalParagraphs
        .map((p, idx) => `<p class="reveal-line" style="--line-index: ${idx + 1}">${escapeHtml(p)}</p>`)
        .join("");
    }

    const scrapCollage = document.getElementById("scrap-collage");
    if (scrapCollage && Array.isArray(cfg.scrapbook?.photos)) {
      scrapCollage.innerHTML = cfg.scrapbook.photos
        .map(
          (item, i) => `
          <div class="scrap-item">
            <div class="photo-slot is-missing">
              <img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.caption || `Scrapbook ${i + 1}`)}" />
              <div class="photo-placeholder">
                <span class="ph-icon">✨</span>
                <span class="ph-text">${escapeHtml(item.src.split("/").pop())}</span>
              </div>
            </div>
            <p class="polaroid-caption">${escapeHtml(item.caption || "")}</p>
          </div>`
        )
        .join("");
      attachPhotoHandlers(scrapCollage);
    }

    attachPhotoHandlers(document);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  }

  function setPhoto(imgId, src) {
    const img = document.getElementById(imgId);
    if (!img || !src) return;
    img.src = src;
  }

  function attachPhotoHandlers(root) {
    root.querySelectorAll(".photo-slot img").forEach((img) => {
      const slot = img.closest(".photo-slot");
      if (!slot) return;
      const markLoaded = () => slot.classList.remove("is-missing");
      const markMissing = () => slot.classList.add("is-missing");
      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markMissing);
      if (img.complete) {
        if (img.naturalWidth > 0) markLoaded();
        else markMissing();
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // ---------- 2. Navigation & Progress Dots ----------
  function renderDots() {
    const dotsWrap = document.getElementById("page-dots");
    if (!dotsWrap) return;
    dotsWrap.innerHTML = PAGE_ORDER.map(
      (page) =>
        `<button class="page-dot ${page === currentPage ? "active" : ""}" data-dot-page="${page}" title="${page}" aria-label="Go to ${page}"></button>`
    ).join("");
    dotsWrap.querySelectorAll(".page-dot").forEach((btn) => {
      btn.addEventListener("click", () => goToPage(btn.dataset.dotPage));
    });
  }

  function goToPage(pageName) {
    document.querySelectorAll(".page").forEach((sec) => {
      sec.classList.toggle("active", sec.dataset.page === pageName);
    });
    currentPage = pageName;
    const activeDot = PAGE_ORDER.includes(pageName) ? pageName : "choose";
    document.querySelectorAll(".page-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.dotPage === activeDot);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- 3. Page Interactions ----------
  function bindInteractions() {
    // Page 1 -> Page 2
    document.getElementById("cover-next-btn")?.addEventListener("click", () => {
      goToPage("candles");
    });

    // Page 2: Blow out candles
    document.getElementById("cake-button")?.addEventListener("click", () => {
      if (candlesBlown) return;
      candlesBlown = true;
      document.getElementById("flames-layer")?.classList.add("blown-out");
      setText("candles-title", cfg.candles?.titleAfter || "Yay!! Happy Birthdayyy");
      setText("candles-hint", cfg.candles?.hintAfter || "Make a wish... ✨");
      document.getElementById("candles-next-btn")?.classList.remove("hidden");
      launchConfetti(140);
    });

    document.getElementById("candles-next-btn")?.addEventListener("click", () => {
      goToPage("accept");
    });

    // Page 3: Accept or Please try again loop
    document.getElementById("accept-yes-btn")?.addEventListener("click", () => {
      launchConfetti(80);
      goToPage("choose");
    });

    document.getElementById("accept-no-btn")?.addEventListener("click", () => {
      setText("accept-title", cfg.accept?.tryAgainTitle || "Please try again");
      document.getElementById("accept-choices")?.classList.add("hidden");
      document.getElementById("try-again-choices")?.classList.remove("hidden");
    });

    document.getElementById("try-again-ok-btn")?.addEventListener("click", () => {
      setText("accept-title", cfg.accept?.question || "Accept your gifts?");
      document.getElementById("try-again-choices")?.classList.add("hidden");
      document.getElementById("accept-choices")?.classList.remove("hidden");
    });

    // Page 4: Gift cards
    document.querySelectorAll("[data-open-gift]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-open-gift");
        goToPage(target);
      });
    });

    // Back buttons
    document.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToPage(btn.getAttribute("data-go"));
      });
    });
  }

  // ---------- 4. Confetti Engine ----------
  function launchConfetti(count = 100) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#3d6f9f", "#7fa5cc", "#d7e6f5", "#f5a623", "#ffffff", "#274f78"];
    const pieces = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.rot += p.vr;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      frame++;
      if (alive && frame < 240) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // ---------- 5. Music Player (Custom MP3 or Web Audio Music Box) ----------
  let audioEl = null;
  let audioCtx = null;
  let musicPlaying = false;
  let musicTimer = null;

  const MELODY = [
    [261.63, 0.35], [261.63, 0.2], [293.66, 0.5], [261.63, 0.5], [349.23, 0.5], [329.63, 0.9],
    [261.63, 0.35], [261.63, 0.2], [293.66, 0.5], [261.63, 0.5], [392.0, 0.5], [349.23, 0.9],
    [261.63, 0.35], [261.63, 0.2], [523.25, 0.5], [440.0, 0.5], [349.23, 0.5], [329.63, 0.5], [293.66, 0.8],
    [466.16, 0.35], [466.16, 0.2], [440.0, 0.5], [349.23, 0.5], [392.0, 0.5], [349.23, 1.0],
  ];

  function playMusicBoxLoop(idx = 0) {
    if (!musicPlaying || !audioCtx) return;
    const [freq, dur] = MELODY[idx % MELODY.length];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.09, audioCtx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur + 0.02);
    musicTimer = setTimeout(() => playMusicBoxLoop(idx + 1), dur * 1000);
  }

  function setupMusic() {
    const btn = document.getElementById("music-toggle");
    const label = document.getElementById("music-label");
    if (!btn || !label) return;

    const volume = typeof cfg.music?.volume === "number" ? Math.min(1, Math.max(0, cfg.music.volume)) : 0.7;
    const rawUrl = cfg.music?.audioUrl?.trim();
    const domAudio = document.getElementById("bg-audio");
    let useCustomAudio = Boolean(rawUrl);

    if (useCustomAudio && domAudio) {
      domAudio.src = encodeURI(rawUrl);
      domAudio.volume = volume;
      domAudio.load();
      audioEl = domAudio;
      domAudio.addEventListener("error", () => {
        useCustomAudio = false;
        audioEl = null;
        if (musicPlaying) startMusicBox();
      });
    }

    function startMusic() {
      if (musicPlaying) return;
      musicPlaying = true;
      btn.setAttribute("aria-pressed", "true");
      label.textContent = "Pause Music";

      if (useCustomAudio && audioEl) {
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            musicPlaying = false;
            btn.setAttribute("aria-pressed", "false");
            label.textContent = "Play Music";
          });
        }
      } else {
        startMusicBox();
      }
    }

    function startMusicBox() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      playMusicBoxLoop(0);
    }

    function stopMusic() {
      musicPlaying = false;
      btn.setAttribute("aria-pressed", "false");
      label.textContent = "Play Music";
      if (audioEl) audioEl.pause();
      clearTimeout(musicTimer);
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (musicPlaying) stopMusic();
      else startMusic();
    });

    // Optional: gently start music on the user's first click anywhere (excluding the toggle button itself)
    if (cfg.music?.autoplayOnFirstTap) {
      const onFirstInteraction = (e) => {
        if (e.target && e.target.closest("#music-toggle")) return;
        document.removeEventListener("click", onFirstInteraction);
        if (!musicPlaying) startMusic();
      };
      document.addEventListener("click", onFirstInteraction);
    }
  }

  // ---------- Boot ----------
  initContent();
  renderDots();
  bindInteractions();
  setupMusic();
})();
