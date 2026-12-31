// ===== 1. Live Fireworks Background =====
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let width = window.innerWidth;
let height = window.innerHeight;

if (canvas && ctx) {
  canvas.width = width;
  canvas.height = height;
}

window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;
  if (canvas) {
    canvas.width = width;
    canvas.height = height;
  }
});

const rockets = [];
const sparks = [];
const palette = ["#7CC4FF", "#BCE3FF", "#5DA9FF", "#E6F4FF", "#90E0EF"];

function launchFirework(
  targetX = Math.random() * width * 0.8 + width * 0.1,
  targetY = Math.random() * height * 0.42 + height * 0.08
) {
  const startX = Math.random() * width * 0.7 + width * 0.15;
  rockets.push({
    x: startX,
    y: height + 10,
    targetX,
    targetY,
    vx: (targetX - startX) / 42,
    vy: (targetY - (height + 10)) / 42,
    color: palette[Math.floor(Math.random() * palette.length)],
  });
}

function explode(x, y, color) {
  const count = window.innerWidth < 520 ? 36 : 58;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = Math.random() * 4.2 + 1.4;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.014 + 0.011,
      radius: Math.random() * 2.4 + 1,
      color: i % 5 === 0 ? "#FFFFFF" : color,
    });
  }
}

function renderFireworks() {
  if (!canvas || !ctx) return;
  ctx.fillStyle = "rgba(4, 9, 20, 0.22)";
  ctx.fillRect(0, 0, width, height);

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.x += r.vx;
    r.y += r.vy;

    ctx.beginPath();
    ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = r.color;
    ctx.fill();

    if (r.y <= r.targetY) {
      explode(r.x, r.y, r.color);
      rockets.splice(i, 1);
    }
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.055;
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(renderFireworks);
}

renderFireworks();
launchFirework(width * 0.3, height * 0.22);
launchFirework(width * 0.7, height * 0.18);
setInterval(() => launchFirework(), 1650);

document.addEventListener("pointerdown", (e) => {
  launchFirework(e.clientX, Math.max(70, e.clientY * 0.55));
});

// ===== 2. Final Seconds Counter (2026 -> 2027) =====
const countdownTag = document.getElementById("countdownTag");
const target2027 = new Date("2027-01-01T00:00:00").getTime();

function updateCountdown() {
  if (!countdownTag) return;
  const diff = target2027 - Date.now();
  if (diff <= 0) {
    countdownTag.textContent = "Welcome 2027";
    return;
  }
  const hrs = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  countdownTag.textContent = `${hrs}:${mins}:${secs} to 2027`;
}
updateCountdown();
setInterval(updateCountdown, 1000);