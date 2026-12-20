const FINALE_SRC = "assets/leonardo-parachute-finale-web.mp4";
const FADE_MS = 420;

export function createParachuteFinale({
  overlay,
  video,
  muteBtn,
  skipBtn,
  captionEl,
  onComplete,
}) {
  let running = false;
  let finishing = false;
  let fadeTimer = 0;
  let completeTimer = 0;
  let mutedByUser = false;

  video.src = FINALE_SRC;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.preload = "auto";
  video.controls = false;
  video.setAttribute("controlslist", "nodownload nofullscreen noremoteplayback");

  function clearFadeTimer() {
    if (fadeTimer) {
      window.clearTimeout(fadeTimer);
      fadeTimer = 0;
    }
    if (completeTimer) {
      window.clearTimeout(completeTimer);
      completeTimer = 0;
    }
  }

  function setMuteUi(muted) {
    if (!muteBtn) return;
    muteBtn.setAttribute("aria-pressed", String(muted));
    muteBtn.setAttribute("aria-label", muted ? "ביטול השתקה" : "השתקת הסרטון");
    muteBtn.classList.toggle("is-muted", muted);
    muteBtn.querySelector(".mute-on")?.toggleAttribute("hidden", muted);
    muteBtn.querySelector(".mute-off")?.toggleAttribute("hidden", !muted);
  }

  function showOverlay() {
    overlay.hidden = false;
    overlay.classList.remove("hidden", "is-leaving");
    overlay.classList.add("is-visible");
    overlay.setAttribute("aria-hidden", "false");
  }

  function hideOverlay({ immediate = false } = {}) {
    overlay.classList.remove("is-visible");
    overlay.classList.add("is-leaving");
    const finish = () => {
      overlay.hidden = true;
      overlay.classList.add("hidden");
      overlay.classList.remove("is-leaving");
      overlay.setAttribute("aria-hidden", "true");
    };
    if (immediate) {
      finish();
      return;
    }
    fadeTimer = window.setTimeout(finish, FADE_MS);
  }

  async function playVideo() {
    video.muted = mutedByUser;
    video.defaultMuted = mutedByUser;
    try {
      await video.play();
      setMuteUi(video.muted);
      return;
    } catch (error) {
      if (mutedByUser) throw error;
    }

    video.muted = true;
    video.defaultMuted = true;
    await video.play();
    setMuteUi(true);
  }

  async function start() {
    clearFadeTimer();
    finishing = false;
    running = true;
    mutedByUser = false;
    if (captionEl) {
      captionEl.textContent = "לאונרדו פותח את החלון ויוצא לטיסה עם המצנח מעל טוסקנה ופירנצה!";
    }
    showOverlay();
    try {
      video.pause();
      if (video.currentTime !== 0) video.currentTime = 0;
      await playVideo();
    } catch (error) {
      console.warn("Parachute finale could not play", error);
      complete();
    }
  }

  function complete() {
    if (!running || finishing) return;
    finishing = true;
    running = false;
    video.pause();
    hideOverlay();
    completeTimer = window.setTimeout(() => {
      completeTimer = 0;
      onComplete();
    }, FADE_MS);
  }

  function stop({ immediate = true } = {}) {
    clearFadeTimer();
    running = false;
    finishing = true;
    video.pause();
    hideOverlay({ immediate });
  }

  function toggleMute() {
    mutedByUser = !video.muted;
    video.muted = mutedByUser;
    video.defaultMuted = mutedByUser;
    setMuteUi(video.muted);
    if (!video.muted && video.paused && running) {
      video.play().catch(() => {
        video.muted = true;
        mutedByUser = true;
        setMuteUi(true);
      });
    }
  }

  muteBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMute();
  });
  skipBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    complete();
  });
  video.addEventListener("ended", complete);
  video.addEventListener("error", () => {
    console.warn("Parachute finale video failed to load");
    complete();
  });

  setMuteUi(false);

  return {
    start,
    stop,
    replay: start,
    isRunning: () => running,
  };
}
