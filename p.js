// ── PETALS ──
const petalColors = [
  "#FFB6C1",
  "#FF8FAB",
  "#F8BBD9",
  "#FF69B4",
  "#FFD1DC",
  "#FFAEC9",
];
function createPetal() {
  const c = document.getElementById("petalCanvas");
  const p = document.createElement("div");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "vw";
  p.style.background =
    petalColors[Math.floor(Math.random() * petalColors.length)];
  p.style.width = 8 + Math.random() * 12 + "px";
  p.style.height = 10 + Math.random() * 16 + "px";
  const dur = 5 + Math.random() * 8;
  p.style.animationDuration = dur + "s";
  p.style.animationDelay = Math.random() * 5 + "s";
  c.appendChild(p);
  setTimeout(() => p.remove(), (dur + 5) * 1000);
}
setInterval(createPetal, 400);

// ── LOADING ──
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("pin-gate").classList.add("active");
  }, 2800);
});

// ── PIN ──
let pinVal = "";
const SECRET = "080703";
function pinInput(n) {
  if (pinVal.length >= 6) return;
  pinVal += n;
  document.getElementById("d" + (pinVal.length - 1)).classList.add("filled");
}
function pinDelete() {
  if (!pinVal.length) return;
  document.getElementById("d" + (pinVal.length - 1)).classList.remove("filled");
  pinVal = pinVal.slice(0, -1);
}
function pinConfirm() {
  if (pinVal === SECRET) {
    document.getElementById("pin-gate").classList.remove("active");
    document.getElementById("gift-screen").classList.add("active");
  } else {
    const e = document.getElementById("pinError");
    e.classList.add("show");
    setTimeout(() => e.classList.remove("show"), 2000);
    // reset
    pinVal = "";
    for (let i = 0; i < 6; i++)
      document.getElementById("d" + i).classList.remove("filled");
  }
}

// ── GIFT ──
function openGift() {
  const txt = document.getElementById("giftText");
  txt.textContent = "✨ Opening your gift... ✨";
  const burst = document.createElement("div");
  burst.className = "gift-burst";
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 900);
  setTimeout(() => {
    document.getElementById("gift-screen").classList.remove("active");
    document.getElementById("main").classList.add("active");
    initObservers();
    setTimeout(
      () => document.getElementById("birthday-popup").classList.add("active"),
      800,
    );
  }, 900);
}
function closePopup() {
  document.getElementById("birthday-popup").classList.remove("active");
}

// ── BOUQUET ──
function bloomFlower(el) {
  el.classList.add("bloomed");
  document.getElementById("flowerMsg").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("flowerMsg").textContent = el.dataset.msg;
    document.getElementById("flowerMsg").style.opacity = "1";
  }, 200);
}

// ── LIGHTBOX ──
function openLightbox(src) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox").classList.add("active");
}
document.getElementById("lightbox-close").onclick = () => {
  document.getElementById("lightbox").classList.remove("active");
};
document.getElementById("lightbox").onclick = function (e) {
  if (e.target === this) this.classList.remove("active");
};

// ── MUSIC PLAYER ──
const tracks = [
  { title: "my soul in united", artist: "my soul in united", src: "mysoulinunited.mp3" },
  { title: "Untuk mencintaimu", artist: "Untuk Mencintaimu", src: "untukmencintaimu.mp3" },
  { title: "Terbuang dalamwaktu", artist: "Terbuang Dalamwaktu", src: "terbuangdalamwaktu.mp3" },
];
const audio = document.getElementById("audioEl");
const playBtn = document.getElementById("playBtn");
const vinyl = document.getElementById("vinyl");
const fillEl = document.getElementById("progressFill");
const thumbEl = document.getElementById("progressThumb");
const curEl = document.getElementById("timeCurrent");
const durEl = document.getElementById("timeDuration");
const noticeEl = document.getElementById("audioNotice");
let currentTrack = 0;
let isMuted = false;

function fmtTime(s) {
  if (isNaN(s)) return "0:00";
  const m = Math.floor(s / 60),
    sec = Math.floor(s % 60);
  return m + ":" + (sec < 10 ? "0" : "") + sec;
}

function loadTrack(i, autoplay) {
  currentTrack = i;
  const t = tracks[i];
  document.getElementById("playerTrack").textContent = t.title;
  document.getElementById("playerArtist").textContent = t.artist;
  audio.src = t.src;
  audio.load();
  noticeEl.textContent = "";
  fillEl.style.width = "0%";
  thumbEl.style.left = "0%";
  curEl.textContent = "0:00";
  durEl.textContent = "0:00";
  // update playlist highlight
  document.querySelectorAll(".pl-item").forEach((el, idx) => {
    el.classList.toggle("active", idx === i);
  });
  document.querySelectorAll(".pl-playing").forEach((el, idx) => {
    el.style.display = "none";
  });
  if (autoplay) {
    audio
      .play()
      .then(() => {
        setPlayState(true);
      })
      .catch(() => {
        noticeEl.textContent =
          "⚠️ File musik tidak ditemukan. Pastikan file music" +
          (i + 1) +
          ".mp3 ada di folder yang sama.";
        setPlayState(false);
      });
  } else {
    setPlayState(false);
  }
}

function setPlayState(playing) {
  if (playing) {
    playBtn.textContent = "⏸";
    vinyl.classList.add("spinning");
    document.getElementById("pl-play-" + currentTrack).style.display = "inline";
  } else {
    playBtn.textContent = "▶";
    vinyl.classList.remove("spinning");
    document
      .querySelectorAll(".pl-playing")
      .forEach((el) => (el.style.display = "none"));
  }
}

function togglePlay() {
  if (audio.paused) {
    audio
      .play()
      .then(() => {
        setPlayState(true);
      })
      .catch(() => {
        noticeEl.textContent =
          "⚠️ File musik tidak ditemukan. Pastikan file music" +
          (currentTrack + 1) +
          ".mp3 ada di folder yang sama.";
        setPlayState(false);
      });
  } else {
    audio.pause();
    setPlayState(false);
  }
}

function prevTrack() {
  loadTrack((currentTrack - 1 + tracks.length) % tracks.length, !audio.paused);
}
function nextTrack() {
  loadTrack((currentTrack + 1) % tracks.length, !audio.paused);
}
function selectTrack(i) {
  loadTrack(i, true);
}

// Progress update
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  fillEl.style.width = pct + "%";
  thumbEl.style.left = pct + "%";
  curEl.textContent = fmtTime(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => {
  durEl.textContent = fmtTime(audio.duration);
});
audio.addEventListener("ended", () => {
  nextTrack();
});
audio.addEventListener("error", () => {
  noticeEl.textContent =
    "⚠️ File musik tidak ditemukan. Pastikan file music" +
    (currentTrack + 1) +
    ".mp3 ada di folder yang sama.";
  setPlayState(false);
});

function seekAudio(e) {
  if (!audio.duration) return;
  const bg = document.getElementById("progressBg");
  const rect = bg.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = pct * audio.duration;
}

function setVolume(v) {
  audio.volume = v;
  isMuted = v == 0;
  document.querySelector(".vol-icon").textContent =
    v == 0 ? "🔇" : v < 0.5 ? "🔉" : "🔊";
}
function toggleMute() {
  isMuted = !isMuted;
  audio.muted = isMuted;
  document.querySelector(".vol-icon").textContent = isMuted ? "🔇" : "🔊";
  document.getElementById("volSlider").value = isMuted ? 0 : audio.volume;
}

// Init first track (no autoplay)
audio.volume = 0.8;
loadTrack(0, false);

// ── JAR ──
const jarMsgs = [
  "Semangat Yordalam menghadapi tantangan menginspirasi saya setiap hari.. 🌟",
  "Kehadiran Yor saja sudah cukup untuk membuat dunia terasa aman dan hangat. 🤍",
  "Cara Yor peduli terhadap orang lain—itu membuat hati saya terasa begitu penuh.💕",
  "Tawamu sungguh merupakan salah satu suara favoritku di dunia. 😊",
  "Aku bersyukur atas setiap pesan, setiap tatapan, dan setiap momen kecil bersamamu. 🌸",
  "Kamu membuat hari-hari biasa terasa seperti sesuatu yang patut dikenang. ✨",
  "Kebaikan hatimu sungguh langka dan tulus—dunia menjadi lebih baik dengan kehadiranmu. 🌺",
  "Aku suka caramu memperhatikan hal-hal kecil. Itu menunjukkan betapa indahnya hatimu. 🌷",
];
function shakeJar() {
  const j = document.getElementById("jarEmoji");
  j.classList.remove("shaking");
  void j.offsetWidth;
  j.classList.add("shaking");
  const m = document.getElementById("jarMsg");
  m.classList.remove("show");
  setTimeout(() => {
    m.textContent =
      '"' + jarMsgs[Math.floor(Math.random() * jarMsgs.length)] + '"';
    m.classList.add("show");
  }, 550);
}

// ── SCROLL REVEAL ──
function initObservers() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  const tlObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.2 },
  );
  document.querySelectorAll(".tl-item").forEach((el) => tlObs.observe(el));
}
