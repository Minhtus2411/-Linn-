const TOTAL_IMAGES = 27;
const TOTAL_FLOWERS = 9;
function imgSrc(n)    { return `../img/Anh (${n}).jpg`; }
function flowerSrc(n) { return `../flower/Anh (${n}).png`; }
const allImgSrcs    = Array.from({ length: TOTAL_IMAGES },  (_, i) => imgSrc(i + 1));
const allFlowerSrcs = Array.from({ length: TOTAL_FLOWERS }, (_, i) => flowerSrc(i + 1));

let popMessages = [
  'Anh yêu em',
  'I love you'
];
fetch('./style/mess.txt')
  .then(res => res.ok ? res.text() : Promise.reject(res.status))
  .then(text => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length) popMessages = lines;
  })
  .catch(() => {});

function randomPopMessage() {
  return popMessages[Math.floor(Math.random() * popMessages.length)];
}

// ── Cake geometry config ─────────────────────────────────────
const BASE_CFG  = { radius: 240, height: 160, numSeg: 24 };
const TOP_CFG   = { radius: 160, height: 120, numSeg: 18 };

// ── DOM refs ─────────────────────────────────────────────────
const cakePivot  = document.getElementById('cakePivot');
const tierBase   = document.getElementById('tierBase');
const tierTopEl  = document.getElementById('tierTopPart');
const baseWalls  = document.getElementById('baseWalls');
const topWalls   = document.getElementById('topWalls');
const flamePos   = document.getElementById('flamePos');
const candleHint = document.getElementById('candleHint');
const cakeScene  = document.getElementById('cakeScene');

// ── Rotation state ───────────────────────────────────────────
let currentRotX = -20;
let currentRotY = 0;
let rafId       = null;
let isSliced    = false;

// ── Mouse / touch drag ───────────────────────────────────────
let dragActive  = false;
let lastX = 0, lastY = 0;

document.addEventListener('mousedown',  onDragStart);
document.addEventListener('mousemove',  onDragMove);
document.addEventListener('mouseup',    onDragEnd);
document.addEventListener('touchstart', e => onDragStart(e.touches[0]), { passive: true });
document.addEventListener('touchmove',  e => { e.preventDefault(); onDragMove(e.touches[0]); }, { passive: false });
document.addEventListener('touchend',   onDragEnd);

function onDragStart(e) {
  dragActive = true;
  lastX = e.clientX;
  lastY = e.clientY;
}
function onDragMove(e) {
  if (!dragActive) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  currentRotY += dx * 0.5;
  currentRotX += dy * 0.5;
  currentRotX = Math.max(-45, Math.min(45, currentRotX));
}
function onDragEnd() {
  dragActive = false;
}

// ── Build side-wall segments ─────────────────────────────────
function buildWalls(container, cfg) {
  const { radius, height, numSeg } = cfg;
  const segW = 2 * radius * Math.tan(Math.PI / numSeg) + 2; 

  for (let i = 0; i < numSeg; i++) {
    const seg = document.createElement('div');
    seg.className = 'tier-side-segment';
    seg.style.width  = segW + 'px';
    seg.style.height = height + 'px';
    seg.style.transform =
      `translate(-50%, -50%) rotateY(${i * (360 / numSeg)}deg) translateZ(${radius}px)`;

    // Attach a photo image on every segment
    const img = document.createElement('img');
    img.src = randomImgSrc();
    img.draggable = false;
    seg.appendChild(img);
    container.appendChild(seg);
  }
}

buildWalls(baseWalls, BASE_CFG);
buildWalls(topWalls,  TOP_CFG);

// ── Assign images to faces ───────────────────────────────────
function setFaceImage(faceEl, src) {
  let img = faceEl.querySelector('img');
  if (!img) {
    img = document.createElement('img');
    img.draggable = false;
    faceEl.appendChild(img);
  }
  img.src = src;
}

// Initial face images
setFaceImage(tierBase.querySelector('.tier-top'),    randomImgSrc());
setFaceImage(tierBase.querySelector('.tier-bottom'), randomImgSrc());
setFaceImage(tierTopEl.querySelector('.tier-top'),   randomImgSrc());
setFaceImage(tierTopEl.querySelector('.tier-bottom'), randomImgSrc());

// ── Image cycling (every 200ms) ──────────────────────────────
let imgCycleId = null;

function cycleImages() {
  const allSegs = [
    ...Array.from(baseWalls.querySelectorAll('.tier-side-segment')),
    ...Array.from(topWalls.querySelectorAll('.tier-side-segment'))
  ];
  const swapCount = Math.ceil(allSegs.length * 0.18);
  shuffleArray(allSegs).slice(0, swapCount).forEach(seg => {
    const img = seg.querySelector('img');
    if (img) img.src = randomImgSrc();
  });
}

imgCycleId = setInterval(cycleImages, 2200);

// ── Auto-rotation RAF loop ───────────────────────────────────
function animate() {
  if (!isSliced) {
    currentRotY += 0.2; 
  }

  baseWalls.style.transform = `rotateY(${-currentRotY * 1.5}deg)`;
  topWalls.style.transform  = `rotateY(${ currentRotY * 1.5}deg)`;

  cakePivot.style.transform =
    `rotateX(${currentRotX}deg) rotateY(${currentRotY}deg)`;

  rafId = requestAnimationFrame(animate);
}

animate();

// ── Flame click → balloon effect ─────────────────────────────
document.querySelectorAll('.flame').forEach(flame => {
  flame.addEventListener('click', triggerBalloons);
});

function triggerBalloons() {
  if (isSliced) return;
  isSliced = true;
  clearInterval(imgCycleId);

  candleHint.style.opacity = '0';

  const FADE_MS = 1200;
  let fadeStart = null;

  function fadeStep(ts) {
    if (!fadeStart) fadeStart = ts;
    const t = Math.min((ts - fadeStart) / FADE_MS, 1);
    const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    currentRotY += 0.2;
    baseWalls.style.transform = `rotateY(${-currentRotY * 1.5}deg)`;
    topWalls.style.transform  = `rotateY(${ currentRotY * 1.5}deg)`;
    cakePivot.style.transform = `rotateX(${currentRotX}deg) rotateY(${currentRotY}deg)`;
    cakeScene.style.opacity   = (1 - ease).toString();

    if (t < 1) {
      rafId = requestAnimationFrame(fadeStep);
    } else {
      cakePivot.style.display = 'none';
      candleHint.textContent = 'Hãy nhấn vào bong bóng';
      candleHint.style.opacity = '1';
      startBalloonEffect();
    }
  }

  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(fadeStep);
}

const balloonColors = ['#ff6b81', '#ff4757', '#74b9ff', '#55efc4', '#fab1a0', '#a29bfe', '#fdcb6e', '#ffeaa7'];
let balloonInterval = null;

function startBalloonEffect() {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => createBalloon(), i * 250);
  }
  balloonInterval = setInterval(() => {
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      setTimeout(() => createBalloon(), Math.random() * 900);
    }
  }, 1200);
}

function randomFlowerSrc() {
  return allFlowerSrcs[Math.floor(Math.random() * allFlowerSrcs.length)];
}

function createBalloon() {
  const balloon = document.createElement('div');
  balloon.className = 'photo-balloon';

  const size     = Math.random() * 70 + 55;    
  const left     = Math.random() * 88 + 6;     
  const duration = Math.random() * 3 + 4;      
  const rot      = Math.random() * 44 - 22;    
  const color    = balloonColors[Math.floor(Math.random() * balloonColors.length)];

  balloon.style.backgroundImage = `url('${randomImgSrc()}')`;
  balloon.style.width            = size + 'px';
  balloon.style.height           = (size * 1.25) + 'px';
  balloon.style.left             = left + '%';
  balloon.style.setProperty('--duration', duration + 's');
  balloon.style.setProperty('--rot',      rot + 'deg');
  balloon.style.setProperty('--color',    color);

  // ── SVG string (thẳng hoặc uốn lượn) ─────────────────────
  const strLen   = Math.floor(Math.random() * 80) + 55;  
  const svgW     = 50;
  const cx       = svgW / 2;
  const isWavy   = Math.random() > 0.4;  
  const swaySpeed = (Math.random() * 1.9 + 1.6).toFixed(2);
  const swayAmp   = Math.floor(Math.random() * 7) + 4;

  let pathD;
  if (isWavy) {
    // Cubic bezier – uốn lượn tự nhiên
    const bend     = Math.random() * 22 + 8;   
    const side     = Math.random() > 0.5 ? 1 : -1;
    const cp1x     = cx + side * bend;
    const cp1y     = strLen * (0.25 + Math.random() * 0.15);
    const cp2x     = cx - side * bend;
    const cp2y     = strLen * (0.6  + Math.random() * 0.15);
    const endX     = cx + (Math.random() * 10 - 5);
    pathD = `M ${cx} 0 C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${strLen}`;
  } else {   
    const lean = Math.random() * 14 - 7; 
    pathD = `M ${cx} 0 L ${cx + lean} ${strLen}`;
  }

  const NS  = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width',  svgW);
  svg.setAttribute('height', strLen + 2);
  svg.setAttribute('viewBox', `0 0 ${svgW} ${strLen + 2}`);
  svg.style.cssText = [
    'position:absolute',
    `left:calc(50% - ${svgW / 2}px)`,
    'top:calc(100% + 7px)',
    'pointer-events:none',
    'overflow:visible',
    `animation:stringSway ${swaySpeed}s ease-in-out infinite`,
    'transform-origin:top center'
  ].join(';');

  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', pathD);
  path.setAttribute('stroke', 'rgba(255,255,255,0.82)');
  path.setAttribute('stroke-width', '1.8');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke-linecap', 'round');

  svg.appendChild(path);
  balloon.appendChild(svg);

  balloon.addEventListener('click', () => popBalloon(balloon));

  document.body.appendChild(balloon);
  setTimeout(() => { if (balloon.parentNode) balloon.remove(); }, (duration + 0.5) * 1000);
}

function popBalloon(balloon) {
  if (balloon.classList.contains('popping')) return;
  const rect = balloon.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;

  balloon.classList.add('popping');
  setTimeout(() => { if (balloon.parentNode) balloon.remove(); }, 300);

  const size    = 40 + Math.random() * 70;   // 40–110px
  const dur     = 1.8 + Math.random() * 1.4; // 1.8–3.2s
  const spinDur = 0.8 + Math.random() * 1.6; // 0.8–2.4s
  const spinDir = Math.random() > 0.5 ? 'normal' : 'reverse';

  const wrap = document.createElement('div');
  wrap.className = 'pop-flower-wrap';
  wrap.style.left   = (cx - size / 2) + 'px';
  wrap.style.top    = (cy - size / 2) + 'px';
  wrap.style.width  = size + 'px';
  wrap.style.height = size + 'px';
  wrap.style.setProperty('--fall-dur', dur + 's');

  const img = document.createElement('img');
  img.src = randomFlowerSrc();
  img.draggable = false;
  img.style.setProperty('--spin-dur', spinDur + 's');
  img.style.animationDirection = spinDir;

  wrap.appendChild(img);
  document.body.appendChild(wrap);
  setTimeout(() => { if (wrap.parentNode) wrap.remove(); }, (dur + 0.2) * 1000);

  // Randomly also drop a falling message card
  if (Math.random() < 0.5) {
    createPopMessage(cx, cy);
  }
}

function createPopMessage(cx, cy) {
  const dur     = 2.2 + Math.random() * 1.6; // 2.2–3.8s
  const swayDur = 1.4 + Math.random() * 1.2; // 1.4–2.6s
  const lean    = Math.random() * 16 - 8;    // -8 to +8deg

  const msg = document.createElement('div');
  msg.className = 'pop-message';
  msg.textContent = randomPopMessage();
  msg.style.left = cx + 'px';
  msg.style.top  = cy + 'px';
  msg.style.setProperty('--fall-dur', dur + 's');
  msg.style.setProperty('--sway-dur', swayDur + 's');
  msg.style.setProperty('--lean', lean + 'deg');

  document.body.appendChild(msg);
  setTimeout(() => { if (msg.parentNode) msg.remove(); }, (dur + 0.2) * 1000);
}

// ── Responsive scaling ───────────────────────────────────────
function scaleScene() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const sceneW = 500;
  const sceneH = 400;
  const scaleX = vw / sceneW;
  const scaleY = vh / sceneH;
  const scale  = Math.min(scaleX, scaleY, 1); // never scale up beyond 100%
  cakeScene.style.transform = `scale(${scale})`;
}

scaleScene();
window.addEventListener('resize', scaleScene);

// ── Utilities ────────────────────────────────────────────────
function randomImgSrc() {
  return allImgSrcs[Math.floor(Math.random() * allImgSrcs.length)];
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
