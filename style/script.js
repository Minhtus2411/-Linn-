const heartsContainer = document.body;
const imageFiles = Array.from(
  { length: 27 },
  (_, i) => `style/img/Anh (${i + 1}).jpg`,
);

let letterText = [];

async function loadLetter() {
  try {
    const response = await fetch("style/letter.txt");
    const text = await response.text();
    letterText = text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p !== "");
  } catch (error) {
    console.error("Error loading letter.txt:", error);
    letterText = ["Mãi yêu em ❤️"];
  }
}

loadLetter();

const songs = [
  {
    title: "In Love x Có Đôi Điều",
    cover: "style/sound/Anh (1).jpg",
    src: "style/sound/In Love x Có Đôi Điều.mp3",
  },
  {
    title: "Tìm em",
    cover: "style/sound/Anh (2).jpg",
    src: "style/sound/Tìm em.mp3",
  },
  {
    title: "Nơi Này Có Anh",
    cover: "style/sound/Anh (3).jpg",
    src: "style/sound/Nơi Này Có Anh.mp3",
  },
  {
    title: "Dù Có Cách Xa",
    cover: "style/sound/Anh (4).jpg",
    src: "style/sound/Dù Có Cách Xa.mp3",
  },
  {
    title: "Vương",
    cover: "style/sound/Anh (5).jpg",
    src: "style/sound/Vương.mp3",
  },
  {
    title: "Xương Rồng",
    cover: "style/sound/Anh (6).jpg",
    src: "style/sound/Xương Rồng.mp3",
  },
];

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  const icons = ["💙", "✨", "💚", "💎", "🐳", "🌸"];
  const gifs = [
    "https://i.pinimg.com/originals/88/23/82/882382f97862c72e60fc06822e36eb55.gif",
    "https://i.pinimg.com/originals/4e/89/d3/4e89d3e4ec4b1f59b1664e880a875c65.gif",
    "https://i.pinimg.com/originals/b6/6b/1b/b66b1bfe70a9ad4f69dea3b620011222.gif",
    "style/flower/Anh (1).png",
    "style/flower/Anh (7).png",
    "style/flower/Anh (8).png",
    "style/flower/Anh (9).png",
  ];

  const isGif = Math.random() > 0.5;

  if (isGif) {
    const img = document.createElement("img");
    img.src = gifs[Math.floor(Math.random() * gifs.length)];
    const gifSize = Math.random() * 30 + 30;
    img.style.width = `${gifSize}px`;
    img.style.height = "auto";
    heart.appendChild(img);
  } else {
    heart.innerText = icons[Math.floor(Math.random() * icons.length)];
    const size = Math.random() * 20 + 10;
    heart.style.fontSize = `${size}px`;
  }

  const left = Math.random() * 100;
  const duration = Math.random() * 3 + 3;
  const opacity = Math.random() * 0.5 + 0.5;

  heart.style.left = `${left}%`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.opacity = opacity;
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

for (let i = 0; i < 10; i++) {
  setTimeout(createHeart, Math.random() * 3000);
}

setInterval(createHeart, 400);

const btnLetter = document.getElementById("btn-letter");
const letterOverlay = document.getElementById("letter-overlay");
const closeLetter = document.getElementById("close-letter");
const letterBody = document.getElementById("letter-body");
const envelopeElement = document.getElementById("envelope-element");

let typingInterval;
let paragraphIndex = 0;
let charIndex = 0;
let isTyping = false;

function typeWriter() {
  if (paragraphIndex < letterText.length) {
    isTyping = true;
    let p = letterBody.lastElementChild;
    if (!p || charIndex === 0) {
      p = document.createElement("p");
      if (paragraphIndex === letterText.length - 1) {
        p.classList.add("letter-footer");
      }
      letterBody.appendChild(p);
    }

    p.textContent += letterText[paragraphIndex][charIndex];
    charIndex++;
    letterBody.scrollTop = letterBody.scrollHeight;

    if (charIndex < letterText[paragraphIndex].length) {
      typingInterval = setTimeout(typeWriter, 30);
    } else {
      paragraphIndex++;
      charIndex = 0;
      typingInterval = setTimeout(typeWriter, 500);
    }
  } else {
    isTyping = false;
  }
}

function openEnvelope() {
  if (envelopeElement && !envelopeElement.classList.contains("open")) {
    envelopeElement.classList.add("open");
    
    const popSound = new Audio("style/pop.mp3");
    popSound.volume = 0.55;
    popSound.play().catch((err) => console.log("Audio play blocked:", err));
    if (!isTyping && paragraphIndex < letterText.length) {
      setTimeout(typeWriter, 1200);
    }
  }
}

if (envelopeElement) {
  envelopeElement.addEventListener("click", (e) => {
    if (e.target.closest("#close-letter")) return;
    openEnvelope();
  });
}

btnLetter.addEventListener("click", () => {
  // Clear any existing typing interval and reset
  clearTimeout(typingInterval);
  isTyping = false;
  paragraphIndex = 0;
  charIndex = 0;
  letterBody.innerHTML = "";
  if (envelopeElement) {
    envelopeElement.classList.remove("open");
  }
  
  letterOverlay.classList.add("active");
});

closeLetter.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent click bubbling to envelopeElement
  letterOverlay.classList.remove("active");
  clearTimeout(typingInterval);
  isTyping = false;
  paragraphIndex = 0;
  charIndex = 0;
  letterBody.innerHTML = "";
  if (envelopeElement) {
    envelopeElement.classList.remove("open");
  }
});

const btnMusic = document.getElementById("btn-music");
const musicOverlay = document.getElementById("music-overlay");
const closeMusic = document.getElementById("close-music");
const audioPlayer = document.getElementById("audio-player");
const playPauseBtn = document.getElementById("play-pause-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const songTitleText = document.getElementById("song-title-text");
const songArtist = document.getElementById("song-artist");
const albumArt = document.querySelector("#album-art img");
const albumArtContainer = document.getElementById("album-art");
const songListContainer = document.getElementById("song-list");

let songIndex = 0;
let isPlaying = false;

function loadSong(song) {
  const sep = "        ";
  songTitleText.textContent = song.title + sep + song.title;
  const dur = Math.max(5, song.title.length * 0.22).toFixed(1);
  songTitleText.style.setProperty("--mdur", dur + "s");
  // Restart marquee animation if currently scrolling
  if (songTitleText.classList.contains("scrolling")) {
    songTitleText.classList.remove("scrolling");
    void songTitleText.offsetWidth;
    songTitleText.classList.add("scrolling");
  }
  songArtist.style.display = "none";
  albumArt.src = song.cover;
  audioPlayer.src = song.src;
  updateSongListUI();
}

function updateSongListUI() {
  const items = document.querySelectorAll(".song-item");
  items.forEach((item, index) => {
    if (index === songIndex) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

function playSong() {
  const playPromise = audioPlayer.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isPlaying = true;
        playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        albumArtContainer.classList.add("spinning");
        songTitleText.classList.add("scrolling");
        musicStarted = true;
        console.log("Bản quyền thuộc về Dr.Gifter");
        console.log("Tiktok: https://www.tiktok.com/@dr.gifter306");
        console.log("Github: https://github.com/DrGifter");
      })
      .catch((error) => {
        console.log(
          "Phát nhạc bị chặn hoặc lỗi, đang đợi tương tác tiếp theo...",
        );
        isPlaying = false;
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        musicStarted = false;
      });
  }
}

function pauseSong() {
  isPlaying = false;
  playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  albumArtContainer.classList.remove("spinning");
  songTitleText.classList.remove("scrolling");
  audioPlayer.pause();
}

function prevSong() {
  songIndex--;
  if (songIndex < 0) songIndex = songs.length - 1;
  loadSong(songs[songIndex]);
  playSong();
}

function nextSong() {
  songIndex++;
  if (songIndex > songs.length - 1) songIndex = 0;
  loadSong(songs[songIndex]);
  playSong();
}

function updateProgress() {
  const { duration, currentTime } = audioPlayer;
  if (isNaN(duration)) return;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;
  currentTimeEl.innerText = formatTime(currentTime);
  durationEl.innerText = formatTime(duration);
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audioPlayer.duration;
  audioPlayer.currentTime = (clickX / width) * duration;
}

// Populate Song List
songs.forEach((song, index) => {
  const item = document.createElement("div");
  item.classList.add("song-item");
  item.innerHTML = `
    <img src="${song.cover}" alt="${song.title}">
    <div class="song-item-info">
      <div class="song-item-title">${song.title}</div>
    </div>
  `;
  item.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    playSong();
  });
  songListContainer.appendChild(item);
});

const btnImage = document.getElementById("btn-image");
const imageOverlay = document.getElementById("image-overlay");
const closeImage = document.getElementById("close-image");
const photoGrid = document.getElementById("photo-grid");
const lightboxOverlay = document.getElementById("lightbox-overlay");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.getElementById("close-lightbox");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxHeart = document.getElementById("lightbox-heart");
const lightboxBgFlowers = document.getElementById("lightbox-bg-flowers");
let lightboxIndex = 0;

function populateGallery() {
  photoGrid.innerHTML = "";
  imageFiles.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.loading = "lazy";
    img.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(src, index);
    });
    photoGrid.appendChild(img);
  });
}

function populateLightboxFlowers() {
  lightboxBgFlowers.innerHTML = "";
  const count = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.src = flowerImages[Math.floor(Math.random() * flowerImages.length)];
    const r0 = (Math.random() * 360).toFixed(0);
    const r1 = (parseFloat(r0) + (Math.random() - 0.5) * 28).toFixed(0);
    img.style.width = (38 + Math.random() * 58) + "px";
    img.style.left = (5 + Math.random() * 85) + "%";
    img.style.top = (5 + Math.random() * 85) + "%";
    img.style.opacity = (0.07 + Math.random() * 0.1).toFixed(2);
    img.style.filter = `blur(${(2 + Math.random() * 3).toFixed(1)}px)`;
    img.style.setProperty("--lbf-r0", r0 + "deg");
    img.style.setProperty("--lbf-r1", r1 + "deg");
    img.style.setProperty("--lbf-dx", (Math.random() - 0.5) * 18 + "px");
    img.style.setProperty("--lbf-dy", (Math.random() - 0.5) * 18 + "px");
    img.style.setProperty("--lbf-dur", (5 + Math.random() * 6).toFixed(1) + "s");
    img.style.animationDelay = (Math.random() * -6).toFixed(1) + "s";
    lightboxBgFlowers.appendChild(img);
  }
}

function openLightbox(src, index) {
  lightboxImg.src = src;
  lightboxIndex = (index !== undefined) ? index : imageFiles.indexOf(src);
  populateLightboxFlowers();
  lightboxOverlay.classList.add("active");
}

closeLightbox.addEventListener("click", () => {
  lightboxOverlay.classList.remove("active");
});

btnImage.addEventListener("click", () => {
  populateGallery();
  imageOverlay.classList.add("active");
});

const btnGift = document.getElementById("btn-gift");
const giftOverlay = document.getElementById("gift-overlay");
const closeGift = document.getElementById("close-gift");
const fullscreenGiftBtn = document.getElementById("fullscreen-gift");
const giftModalElement = document.getElementById("gift-modal-element");

const giftIframe = document.querySelector(".gift-iframe");

btnGift.addEventListener("click", () => {
  if (giftIframe) {
    giftIframe.src = giftIframe.src;
  }
  giftOverlay.classList.add("active");
});

function giftMenuFlowerBurst() {
  const rect = btnGift.getBoundingClientRect();
  createFlowerBurst(rect.left + rect.width / 2, rect.top + rect.height / 3);
}

btnGift.addEventListener("mouseenter", giftMenuFlowerBurst);
btnGift.addEventListener("touchstart", giftMenuFlowerBurst, { passive: true });

closeGift.addEventListener("click", () => {
  giftOverlay.classList.remove("active");
});

fullscreenGiftBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    if (giftModalElement.requestFullscreen) {
      giftModalElement.requestFullscreen();
    } else if (giftModalElement.webkitRequestFullscreen) {
      giftModalElement.webkitRequestFullscreen();
    } else if (giftModalElement.msRequestFullscreen) {
      giftModalElement.msRequestFullscreen();
    }
    fullscreenGiftBtn.innerHTML = '<i class="fa-solid fa-compress"></i>';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    fullscreenGiftBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
  }
});

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) {
    fullscreenGiftBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
  }
});

closeImage.addEventListener("click", () => {
  imageOverlay.classList.remove("active");
});

btnMusic.addEventListener("click", () => musicOverlay.classList.add("active"));
closeMusic.addEventListener("click", () => {
  musicOverlay.classList.remove("active");
});

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audioPlayer.addEventListener("timeupdate", updateProgress);
audioPlayer.addEventListener("ended", nextSong);
progressBar.addEventListener("click", setProgress);
let musicStarted = false;

function startMusic() {
  if (!musicStarted) {
    playSong();
    musicStarted = true;
  }
}

function handleInteraction() {
  startMusic();
}

window.addEventListener("click", handleInteraction, { capture: true });
window.addEventListener("touchstart", handleInteraction, { capture: true });

loadSong(songs[songIndex]);

const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const passDots = document.querySelectorAll(".dot");
const numBtns = document.querySelectorAll(".num-btn[data-value]");
const deleteBtn = document.querySelector(".num-btn.delete-btn");

let enteredPin = "";
let failCount = 0;
let lastBtnPos = null;
const correctPin = "0209";

function updateDots() {
  passDots.forEach((dot, index) => {
    if (index < enteredPin.length) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function handleInput(num) {
  if (!lockScreen || lockScreen.classList.contains("unlocked")) return;

  if (enteredPin.length < 4) {
    enteredPin += num;
    updateDots();

    if (enteredPin.length === 4) {
      checkPin(); // Call immediately, no setTimeout to preserve user gesture
    }
  }
}

function checkPin() {
  if (enteredPin === correctPin) {
    const ox = lastBtnPos ? lastBtnPos.x : window.innerWidth / 2;
    const oy = lastBtnPos ? lastBtnPos.y : window.innerHeight / 2;
    flowerBurstEffect(ox, oy, unlock);
  } else {
    fail();
  }
}

function unlock() {
  lockScreen.classList.add("unlocked");
  mainContent.classList.remove("main-content-hidden");
  mainContent.classList.add("main-content-visible");
  enteredPin = "";
  updateDots();
  startMusic(); // Trigger music immediately upon unlock
}

function fail() {
  failCount++;
  const dotsContainer = document.getElementById("pass-dots");
  dotsContainer.classList.add("shake");

  if (navigator.vibrate) {
    navigator.vibrate(200);
  }

  setTimeout(() => {
    dotsContainer.classList.remove("shake");
    enteredPin = "";
    updateDots();
    if (failCount >= 2) {
      showHintModal();
    }
  }, 500);
}

function deleteLastDigit() {
  if (enteredPin.length > 0) {
    enteredPin = enteredPin.slice(0, -1);
    updateDots();
  }
}

const flowerImages = Array.from({ length: 9 }, (_, i) => `style/flower/Anh (${i + 1}).png`);

// Decorative background flowers for modals
function addModalFlowers(modalEl) {
  const container = document.createElement("div");
  container.className = "modal-bg-flowers";
  const count = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.src = flowerImages[Math.floor(Math.random() * flowerImages.length)];
    const r0 = (Math.random() * 360).toFixed(0);
    const r1 = (parseFloat(r0) + (Math.random() - 0.5) * 28).toFixed(0);
    img.style.width = (45 + Math.random() * 70) + "px";
    img.style.left = (3 + Math.random() * 88) + "%";
    img.style.top = (3 + Math.random() * 88) + "%";
    img.style.opacity = (0.08 + Math.random() * 0.1).toFixed(2);
    img.style.filter = `blur(${(2.5 + Math.random() * 3.5).toFixed(1)}px)`;
    img.style.setProperty("--lbf-r0", r0 + "deg");
    img.style.setProperty("--lbf-r1", r1 + "deg");
    img.style.setProperty("--lbf-dx", (Math.random() - 0.5) * 20 + "px");
    img.style.setProperty("--lbf-dy", (Math.random() - 0.5) * 20 + "px");
    img.style.setProperty("--lbf-dur", (6 + Math.random() * 7).toFixed(1) + "s");
    img.style.animationDelay = (Math.random() * -8).toFixed(1) + "s";
    container.appendChild(img);
  }
  modalEl.prepend(container);
}

[".letter-modal", ".music-modal", ".image-modal", ".hint-modal"].forEach(sel => {
  const el = document.querySelector(sel);
  if (el) addModalFlowers(el);
});

// Lightbox navigation
function navigateLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + imageFiles.length) % imageFiles.length;
  lightboxImg.style.opacity = "0";
  setTimeout(() => {
    lightboxImg.src = imageFiles[lightboxIndex];
    lightboxImg.style.opacity = "1";
  }, 160);
}

lightboxPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  navigateLightbox(-1);
});

lightboxNext.addEventListener("click", (e) => {
  e.stopPropagation();
  navigateLightbox(1);
});

document.addEventListener("keydown", (e) => {
  if (!lightboxOverlay.classList.contains("active")) return;
  if (e.key === "ArrowLeft")  navigateLightbox(-1);
  if (e.key === "ArrowRight") navigateLightbox(1);
});

// Heart / flower burst on lightbox heart button
function createHeartFlowerBurst(x, y) {
  const hearts = ["❤️", "💖", "💗", "💓", "💝", "🌸", "🌺", "✨"];
  for (let i = 0; i < 22; i++) {
    const useFlower = Math.random() > 0.45;
    const el = document.createElement(useFlower ? "img" : "div");

    if (useFlower) {
      el.src = flowerImages[Math.floor(Math.random() * flowerImages.length)];
      el.style.width = (Math.random() * 28 + 16) + "px";
    } else {
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      el.style.fontSize = (Math.random() * 18 + 14) + "px";
      el.style.lineHeight = "1";
    }

    el.style.position = "fixed";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.pointerEvents = "none";
    el.style.zIndex = "9999";

    const angle = Math.PI * 1.1 + Math.random() * Math.PI * 0.8;
    const speed = 110 + Math.random() * 150;
    const rot = (Math.random() - 0.5) * 540;
    const dur = (0.65 + Math.random() * 0.5).toFixed(2);
    const delay = (Math.random() * 0.12).toFixed(2);

    el.style.setProperty("--hf-dx", Math.cos(angle) * speed + "px");
    el.style.setProperty("--hf-dy", Math.sin(angle) * speed + "px");
    el.style.setProperty("--hf-rot", rot + "deg");
    el.style.animation = `heartFlowerBurst ${dur}s ease-out ${delay}s forwards`;

    document.body.appendChild(el);
    setTimeout(() => el.remove(), (parseFloat(dur) + parseFloat(delay)) * 1000 + 100);
  }
}

let heartClickCount = 0;
let heartClickTimer = null;

lightboxHeart.addEventListener("click", (e) => {
  e.stopPropagation();
  const r = lightboxHeart.getBoundingClientRect();
  createHeartFlowerBurst(r.left + r.width / 2, r.top + r.height / 2);

  heartClickCount++;
  clearTimeout(heartClickTimer);

  if (heartClickCount >= 3) {
    heartClickCount = 0;
    createFlowerRain();
  } else {
    heartClickTimer = setTimeout(() => { heartClickCount = 0; }, 900);
  }
});

function createFlowerRain() {
  const endAt = Date.now() + 2000;
  const step = 85;

  const tick = setInterval(() => {
    if (Date.now() >= endAt) { clearInterval(tick); return; }
    const batch = Math.random() > 0.45 ? 2 : 1;
    for (let i = 0; i < batch; i++) spawnRainFlower();
  }, step);
}

function spawnRainFlower() {
  const hearts = ["❤️", "💖", "💗", "💓", "💝", "🌸", "🌺", "✨"];
  const useFlower = Math.random() > 0.35;

  // Three size tiers for visible variety
  const t = Math.random();
  const size = t < 0.4
    ? 12 + Math.random() * 14     // small:  12–26px
    : t < 0.75
    ? 30 + Math.random() * 28     // medium: 30–58px
    : 65 + Math.random() * 35;    // large:  65–100px

  const inner = document.createElement(useFlower ? "img" : "div");
  if (useFlower) {
    inner.src = flowerImages[Math.floor(Math.random() * flowerImages.length)];
    inner.style.width = size + "px";
    inner.style.display = "block";
  } else {
    inner.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    inner.style.fontSize = Math.round(size * 0.82) + "px";
    inner.style.lineHeight = "1";
    inner.style.display = "block";
  }

  // Spin: faster for small items, slower for large ones
  const spinDur = (0.4 + Math.random() * 1.6).toFixed(2);
  inner.style.animation = `flowerSpin ${spinDur}s linear infinite`;
  if (Math.random() > 0.5) inner.style.animationDirection = "reverse";

  // Wrapper handles falling + fade
  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = (Math.random() * window.innerWidth) + "px";
  wrapper.style.top = "-80px";
  wrapper.style.pointerEvents = "none";
  wrapper.style.zIndex = "9999";

  const dur = (1.0 + Math.random() * 1.4).toFixed(2);
  wrapper.style.animation = `flowerFall ${dur}s ease-in forwards`;

  wrapper.appendChild(inner);
  document.body.appendChild(wrapper);
  setTimeout(() => wrapper.remove(), parseFloat(dur) * 1000 + 100);
}

function createFlowerBurst(x, y) {
  const count = Math.floor(Math.random() * 2) + 2;
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.src = flowerImages[Math.floor(Math.random() * flowerImages.length)];
    img.className = "flower-burst";

    const size = Math.random() * 25 + 35;
    const dx = (Math.random() - 0.5) * 80;
    const rotStart = (Math.random() - 0.5) * 40;
    const rotEnd = (Math.random() - 0.5) * 60;
    const dur = (Math.random() * 0.4 + 0.8).toFixed(2);
    const delay = (i * 80);

    img.style.cssText = `
      width: ${size}px;
      left: ${x - size / 2 + (Math.random() - 0.5) * 20}px;
      top: ${y - size / 2}px;
      --dx: ${dx}px;
      --rot-start: ${rotStart}deg;
      --rot-end: ${rotEnd}deg;
      --dur: ${dur}s;
      animation-delay: ${delay}ms;
      opacity: 0;
    `;

    document.body.appendChild(img);
    setTimeout(() => img.remove(), parseFloat(dur) * 1000 + delay + 100);
  }
}

if (numBtns) {
  numBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      lastBtnPos = { x: cx, y: cy };
      createFlowerBurst(cx, cy);
      handleInput(btn.getAttribute("data-value"));
    });
  });
}

if (deleteBtn) {
  deleteBtn.addEventListener("click", (e) => {
    // e.stopPropagation(); // Removed
    deleteLastDigit();
  });
}

document.addEventListener("keydown", (e) => {
  if (!lockScreen || lockScreen.classList.contains("unlocked")) return;

  if (e.key >= "0" && e.key <= "9") {
    handleInput(e.key);
  } else if (e.key === "Backspace") {
    deleteLastDigit();
  }
});

const resetLockBtn = document.getElementById("btn-reset-lock");
if (resetLockBtn) {
  resetLockBtn.addEventListener("click", () => {
    const rect = resetLockBtn.getBoundingClientRect();
    flowerBurstEffect(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      () => window.location.reload(),
    );
  });
}

// Full-screen Flower Burst (triggered on correct PIN)
function flowerBurstEffect(originX, originY, onComplete) {
  const STEP = 110;
  const JITTER = STEP * 0.15;
  const cols = Math.ceil(window.innerWidth / STEP) + 2;
  const rows = Math.ceil(window.innerHeight / STEP) + 2;

  // Build grid with jitter
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push({
        x: c * STEP + (Math.random() - 0.5) * 2 * JITTER,
        y: r * STEP + (Math.random() - 0.5) * 2 * JITTER,
        row: r,
        col: c,
      });
    }
  }

  // Assign images — no same image among 4 neighbors
  const imgGrid = {};
  cells.forEach((cell) => {
    const { row, col } = cell;
    const forbidden = new Set(
      [[row, col - 1], [row - 1, col], [row - 1, col - 1], [row - 1, col + 1]]
        .map(([r, c]) => imgGrid[`${r},${c}`])
        .filter((v) => v !== undefined),
    );
    let pool = Array.from({ length: 9 }, (_, i) => i).filter((i) => !forbidden.has(i));
    if (!pool.length) pool = Array.from({ length: 9 }, (_, i) => i);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    imgGrid[`${row},${col}`] = chosen;
    cell.imgIndex = chosen;
  });

  // Wave delay proportional to distance from origin
  const dists = cells.map((c) => Math.hypot(c.x - originX, c.y - originY));
  const maxDist = Math.max(...dists);

  const flowers = [];

  cells.forEach((cell, i) => {
    const delay = (dists[i] / maxDist) * 900;
    const img = document.createElement("img");
    img.src = `style/flower/Anh (${cell.imgIndex + 1}).png`;

    const size = 165 + Math.random() * 115;
    const spin = 60 + Math.random() * 240;
    const dx = cell.x - originX;
    const dy = cell.y - originY;

    img.style.cssText = `
      position:fixed;left:${originX}px;top:${originY}px;
      width:${size}px;pointer-events:none;z-index:5500;opacity:0;
      --dx:${dx}px;--dy:${dy}px;--spin:${spin}deg;
      animation:flowerBloom 1600ms ease-out ${delay}ms forwards;
    `;
    img.dataset.targetX = originX + dx;
    document.body.appendChild(img);
    flowers.push(img);
  });

  // onComplete: unlock happens while flowers cover the screen
  setTimeout(() => {
    if (onComplete) onComplete();
  }, 900 + 1500);

  // Exit: all flowers fly left/right
  setTimeout(() => {
    flowers.forEach((img) => {
      const targetX = parseFloat(img.dataset.targetX);
      const isLeft = targetX <= window.innerWidth / 2;
      const exitDist = isLeft ? -(window.innerWidth * 1.5) : window.innerWidth * 1.5;
      const exitRot = (100 + Math.random() * 160) * (isLeft ? -1 : 1);
      img.style.setProperty("--exit-x", `${exitDist}px`);
      img.style.setProperty("--exit-rot", `${exitRot}deg`);
      img.style.animation = "flowerExit 1000ms ease-in forwards";
    });
    setTimeout(() => flowers.forEach((img) => img.remove()), 1100);
  }, 900 + 1600 + 200);
}

// Hint Modal & Scratch Card
const hintOverlay = document.getElementById("hint-overlay");
const closeHint = document.getElementById("close-hint");
let scratchCanvas = null;
let scratchCtx = null;
let scratchListenersAdded = false;

function showHintModal() {
  hintOverlay.classList.add("active");
  setTimeout(initScratchCard, 100);
}

closeHint.addEventListener("click", () => {
  hintOverlay.classList.remove("active");
});

function setupScratchListeners() {
  if (scratchListenersAdded) return;
  scratchListenersAdded = true;

  let isScratching = false;

  function getPos(e) {
    const rect = scratchCanvas.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function scratch(x, y) {
    scratchCtx.globalCompositeOperation = "destination-out";
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 28, 0, Math.PI * 2);
    scratchCtx.fill();
  }

  scratchCanvas.addEventListener("mousedown", (e) => {
    isScratching = true;
    const p = getPos(e);
    scratch(p.x, p.y);
  });
  scratchCanvas.addEventListener("mousemove", (e) => {
    if (!isScratching) return;
    const p = getPos(e);
    scratch(p.x, p.y);
  });
  window.addEventListener("mouseup", () => { isScratching = false; });

  scratchCanvas.addEventListener("touchstart", (e) => {
    e.preventDefault();
    isScratching = true;
    const p = getPos(e);
    scratch(p.x, p.y);
  }, { passive: false });
  scratchCanvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (!isScratching) return;
    const p = getPos(e);
    scratch(p.x, p.y);
  }, { passive: false });
  scratchCanvas.addEventListener("touchend", () => { isScratching = false; });
}

const songListToggleBtn = document.getElementById("song-list-toggle");
if (songListToggleBtn) {
  songListToggleBtn.addEventListener("click", () => {
    songListContainer.classList.toggle("open");
  });
}

function initScratchCard() {
  scratchCanvas = document.getElementById("scratch-canvas");
  scratchCtx = scratchCanvas.getContext("2d");

  scratchCanvas.width = scratchCanvas.offsetWidth;
  scratchCanvas.height = scratchCanvas.offsetHeight;

  const w = scratchCanvas.width;
  const h = scratchCanvas.height;

  const gradient = scratchCtx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, "#ff8aab");
  gradient.addColorStop(1, "#d81b60");
  scratchCtx.fillStyle = gradient;
  scratchCtx.fillRect(0, 0, w, h);

  scratchCtx.fillStyle = "rgba(255, 255, 255, 0.85)";
  scratchCtx.font = "bold 15px sans-serif";
  scratchCtx.textAlign = "center";
  scratchCtx.textBaseline = "middle";
  scratchCtx.fillText("cào để xem", w / 2, h / 2);

  setupScratchListeners();
}
