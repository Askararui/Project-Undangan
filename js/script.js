function bukaUndangan() {
  document.getElementById("cover").style.display = "none";
  document.getElementById("main-content").classList.remove("hidden");
  document.getElementById("bg-music").play();
}
function scrollToMain() {
  document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
}
const canvas = document.getElementById("bokeh");
const ctx = canvas.getContext("2d");

let particles = [];
let w, h;

function init() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  particles = [];

  for (let i = 0; i < 40; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 4 + 2,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: `rgba(${200 + Math.floor(Math.random() * 55)}, ${220 + Math.floor(Math.random() * 35)}, 255, ${Math.random() * 0.6 + 0.2})`
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    // Bounce jika keluar layar
    if (p.x < 0 || p.x > w) p.dx *= -1;
    if (p.y < 0 || p.y > h) p.dy *= -1;
  });

  requestAnimationFrame(draw);
}

window.addEventListener("resize", init);
init();
draw();

const elements = document.querySelectorAll('.scroll-animate');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.2 // elemen muncul saat 20% terlihat
});

elements.forEach(el => observer.observe(el));


// Countdown Timer
const target = new Date("2025-11-07T08:00:00").getTime();
function updateCountdown() {
  const now = new Date().getTime();
  const diff = target - now;
  if (diff < 0) return (document.getElementById("timer").innerText = "Hari Bahagia Telah Tiba!");
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);
  document.getElementById("timer").innerText = `${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
}
setInterval(updateCountdown, 1000);

