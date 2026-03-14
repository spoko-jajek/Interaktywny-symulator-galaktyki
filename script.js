const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  initBg();
});

// ─── STATE ───────────────────────────────────────────────────
let tool = 'star';
let stars = [], planets = [], blackHoles = [], comets = [], particles = [], nebulae = [], bgStars = [];
let mouseX = 0, mouseY = 0;
let frameCount = 0, fps = 60, lastFpsTime = performance.now();
let totalMass = 0;

// ─── BACKGROUND STARS ────────────────────────────────────────
function initBg() {
  bgStars = [];
  for (let i = 0; i < 400; i++) {
    bgStars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2,
      alpha: Math.random() * 0.8 + 0.1,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
    });
  }
}
initBg();

// ─── UTILITIES ───────────────────────────────────────────────
const rand = (a, b) => Math.random() * (b - a) + a;
const randInt = (a, b) => Math.floor(rand(a, b));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const lerp = (a, b, t) => a + (b - a) * t;

const STAR_COLORS = ['#ffffff','#ffe8cc','#ffd0a0','#aaddff','#ccddff','#ffcccc','#00f5ff','#ff9900'];
const PLANET_COLORS = ['#39ff14','#00f5ff','#ff006e','#ffd60a','#ff8c00','#7b68ee','#20b2aa','#dc143c'];

// ─── PARTICLES ───────────────────────────────────────────────
function spawnParticles(x, y, count, color, speed, life, size) {
  for (let i = 0; i < count; i++) {
    const angle = rand(0, Math.PI * 2);
    const spd = rand(speed * 0.3, speed);
    particles.push({
      x, y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd,
      color,
      alpha: 1,
      life: rand(life * 0.5, life),
      maxLife: life,
      size: rand(size * 0.5, size),
      decay: rand(0.01, 0.03),
      glow: size > 2,
    });
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.97;
    p.vy *= 0.97;
    p.life -= p.decay;
    p.alpha = Math.max(0, p.life / p.maxLife);
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function drawParticles() {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    if (p.glow) {
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.size * 4;
    }
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ─── STARS ───────────────────────────────────────────────────
function createStar(x, y) {
  const color = STAR_COLORS[randInt(0, STAR_COLORS.length)];
  const mass = rand(15, 60);
  stars.push({
    x, y,
    r: mass * 0.18,
    color,
    mass,
    age: 0,
    maxAge: rand(800, 3000),
    pulsePhase: rand(0, Math.PI * 2),
    pulseSpeed: rand(0.02, 0.06),
    hasPlanets: Math.random() > 0.4,
    orbitingPlanets: [],
    brightness: rand(0.7, 1.0),
    corona: rand(1.5, 3.0),
  });
  spawnParticles(x, y, 30, color, 3, 1.5, 2);
  totalMass += mass;
  showNotif('GWIAZDA POWSTAŁA', '#00f5ff');
}

function updateStars() {
  for (let i = stars.length - 1; i >= 0; i--) {
    const s = stars[i];
    s.age++;
    s.pulsePhase += s.pulseSpeed;
    // Drift slightly
    s.x += Math.sin(s.age * 0.003 + s.pulsePhase) * 0.05;
    s.y += Math.cos(s.age * 0.002 + s.pulsePhase) * 0.04;

    // Random stellar flare
    if (Math.random() < 0.002) {
      spawnParticles(s.x, s.y, 20, s.color, 2, 1.0, 1.5);
    }

    // Black hole gravity
    for (const bh of blackHoles) {
      const d = dist(s, bh);
      if (d < bh.r * 3) {
        const angle = Math.atan2(bh.y - s.y, bh.x - s.x);
        s.x += Math.cos(angle) * 1.5;
        s.y += Math.sin(angle) * 1.5;
      }
      if (d < bh.r + s.r) {
        bh.mass += s.mass * 0.5;
        bh.r = Math.min(80, bh.r + 2);
        spawnParticles(s.x, s.y, 60, '#9b30ff', 5, 2, 3);
        totalMass -= s.mass * 0.5;
        stars.splice(i, 1);
        showNotif('POCHŁONIĘTA PRZEZ CZARNĄ DZIURĘ', '#9b30ff');
        break;
      }
    }

    // Supernova from old age
    if (s.age > s.maxAge && stars[i]) {
      triggerSupernova(s.x, s.y, s.r * 3);
      stars.splice(i, 1);
    }
  }
}

function drawStars() {
  for (const s of stars) {
    const pulse = 1 + Math.sin(s.pulsePhase) * 0.08;
    const r = s.r * pulse;

    // Corona glow layers
    for (let layer = 3; layer >= 1; layer--) {
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * s.corona * layer);
      grad.addColorStop(0, s.color + 'cc');
      grad.addColorStop(0.3, s.color + '44');
      grad.addColorStop(1, 'transparent');
      ctx.save();
      ctx.globalAlpha = 0.15 / layer;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r * s.corona * layer, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Star body
    const bodyGrad = ctx.createRadialGradient(s.x - r * 0.3, s.y - r * 0.3, 0, s.x, s.y, r);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(0.3, s.color);
    bodyGrad.addColorStop(1, s.color + '88');
    ctx.save();
    ctx.shadowColor = s.color;
    ctx.shadowBlur = r * 4;
    ctx.globalAlpha = s.brightness;
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Diffraction spikes
    ctx.save();
    ctx.globalAlpha = 0.3 * s.brightness;
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 0.5;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 8;
    for (let spike = 0; spike < 4; spike++) {
      const ang = (spike / 4) * Math.PI + s.pulsePhase * 0.1;
      ctx.beginPath();
      ctx.moveTo(s.x + Math.cos(ang) * r, s.y + Math.sin(ang) * r);
      ctx.lineTo(s.x + Math.cos(ang) * r * 5, s.y + Math.sin(ang) * r * 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s.x - Math.cos(ang) * r, s.y - Math.sin(ang) * r);
      ctx.lineTo(s.x - Math.cos(ang) * r * 5, s.y - Math.sin(ang) * r * 5);
      ctx.stroke();
    }
    ctx.restore();
  }
}

// ─── SUPERNOVA ───────────────────────────────────────────────
function triggerSupernova(x, y, radius) {
  spawnParticles(x, y, 200, '#ff4400', rand(6, 12), 4, rand(2, 5));
  spawnParticles(x, y, 150, '#ffaa00', rand(4, 8), 3, rand(1, 3));
  spawnParticles(x, y, 100, '#ffffff', rand(8, 15), 2, rand(1, 2));
  spawnParticles(x, y, 80, '#ff006e', rand(5, 10), 3.5, 2);

  // Shockwave ring
  shockwaves.push({ x, y, r: radius, maxR: Math.max(W, H) * 0.4, alpha: 1.0, speed: rand(4, 8) });

  // Spawn nebula from supernova remnant
  nebulae.push({
    x, y,
    r: rand(60, 120),
    color: ['#ff4400', '#ff006e', '#ffaa00'][randInt(0, 3)],
    alpha: 0.0,
    maxAlpha: rand(0.08, 0.18),
    growing: true,
    age: 0,
    maxAge: 600,
    rotation: rand(0, Math.PI * 2),
  });

  showNotif('💥 SUPERNOWA!', '#ff4400');
}

let shockwaves = [];
function updateShockwaves() {
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += sw.speed;
    sw.alpha *= 0.97;
    if (sw.alpha < 0.01) shockwaves.splice(i, 1);
  }
}
function drawShockwaves() {
  for (const sw of shockwaves) {
    ctx.save();
    ctx.globalAlpha = sw.alpha;
    ctx.strokeStyle = '#ff8800';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#ff4400';
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

// ─── BLACK HOLES ─────────────────────────────────────────────
function createBlackHole(x, y) {
  blackHoles.push({
    x, y,
    r: rand(20, 35),
    mass: rand(500, 1000),
    rotation: 0,
    rotSpeed: rand(0.01, 0.03),
    age: 0,
    accretionColor: ['#9b30ff','#6600cc','#cc00ff'][randInt(0,3)],
    jets: Math.random() > 0.5,
  });
  spawnParticles(x, y, 100, '#9b30ff', 8, 3, 3);
  showNotif('🌀 CZARNA DZIURA OTWARTA', '#9b30ff');
}

function updateBlackHoles() {
  for (const bh of blackHoles) {
    bh.age++;
    bh.rotation += bh.rotSpeed;
    // Pull nearby particles
    for (const p of particles) {
      const d = dist(p, bh);
      if (d < bh.r * 8 && d > bh.r) {
        const angle = Math.atan2(bh.y - p.y, bh.x - p.x);
        const force = (bh.mass / 1000) / (d * 0.1);
        p.vx += Math.cos(angle) * force;
        p.vy += Math.sin(angle) * force;
        // Orbital slingshot tint
        p.color = bh.accretionColor;
      }
    }
    // Emit accretion disk particles
    if (Math.random() < 0.4) {
      const angle = rand(0, Math.PI * 2);
      const d = rand(bh.r * 1.2, bh.r * 4);
      particles.push({
        x: bh.x + Math.cos(angle) * d,
        y: bh.y + Math.sin(angle) * d,
        vx: Math.cos(angle + Math.PI / 2) * rand(0.5, 2),
        vy: Math.sin(angle + Math.PI / 2) * rand(0.5, 2),
        color: bh.accretionColor,
        alpha: rand(0.3, 0.8),
        life: rand(0.3, 0.8),
        maxLife: 0.8,
        size: rand(0.5, 2),
        decay: rand(0.02, 0.05),
        glow: true,
      });
    }
    // Relativistic jets
    if (bh.jets && frameCount % 3 === 0) {
      for (let s = -1; s <= 1; s += 2) {
        spawnParticles(bh.x, bh.y - s * bh.r, 3, '#ffffff', rand(3, 6), 1.5, 1);
      }
    }
  }
}

function drawBlackHoles() {
  for (const bh of blackHoles) {
    // Spacetime distortion rings
    for (let ring = 6; ring >= 1; ring--) {
      ctx.save();
      ctx.globalAlpha = 0.06 * ring;
      ctx.strokeStyle = bh.accretionColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bh.x, bh.y, bh.r * ring * 0.7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Accretion disk (ellipse)
    ctx.save();
    ctx.translate(bh.x, bh.y);
    ctx.rotate(bh.rotation);
    const diskGrad = ctx.createRadialGradient(0, 0, bh.r * 0.8, 0, 0, bh.r * 3.5);
    diskGrad.addColorStop(0, bh.accretionColor + 'ff');
    diskGrad.addColorStop(0.5, bh.accretionColor + '88');
    diskGrad.addColorStop(1, 'transparent');
    ctx.globalAlpha = 0.7;
    ctx.shadowColor = bh.accretionColor;
    ctx.shadowBlur = 30;
    ctx.scale(1, 0.25);
    ctx.fillStyle = diskGrad;
    ctx.beginPath();
    ctx.arc(0, 0, bh.r * 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Event horizon (pure black)
    ctx.save();
    ctx.shadowColor = bh.accretionColor;
    ctx.shadowBlur = 40;
    ctx.fillStyle = '#000000';
    ctx.strokeStyle = bh.accretionColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bh.x, bh.y, bh.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Photon sphere
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 0.5;
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.arc(bh.x, bh.y, bh.r * 1.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

// ─── PLANETS ─────────────────────────────────────────────────
function createPlanet(x, y) {
  const color = PLANET_COLORS[randInt(0, PLANET_COLORS.length)];
  const hostStar = stars.length > 0 ? stars[Math.floor(Math.random() * stars.length)] : null;
  planets.push({
    x, y,
    r: rand(6, 18),
    color,
    orbitHost: hostStar,
    orbitAngle: rand(0, Math.PI * 2),
    orbitSpeed: rand(0.005, 0.025),
    orbitRadius: hostStar ? rand(80, 200) : 0,
    axialTilt: rand(0, 0.5),
    ringChance: Math.random() > 0.6,
    ringColor: color + '88',
    moons: Math.random() > 0.5 ? randInt(1, 3) : 0,
    moonAngles: [rand(0, Math.PI*2), rand(0, Math.PI*2), rand(0, Math.PI*2)],
    moonSpeeds: [rand(0.02, 0.06), rand(0.02, 0.06), rand(0.02, 0.06)],
    atmosphere: Math.random() > 0.4,
    age: 0,
  });
  spawnParticles(x, y, 20, color, 2, 1.2, 1.5);
  showNotif('🪐 PLANETA UFORMOWANA', '#39ff14');
}

function updatePlanets() {
  for (const p of planets) {
    p.age++;
    if (p.orbitHost && stars.includes(p.orbitHost)) {
      p.orbitAngle += p.orbitSpeed;
      p.x = p.orbitHost.x + Math.cos(p.orbitAngle) * p.orbitRadius;
      p.y = p.orbitHost.y + Math.sin(p.orbitAngle) * p.orbitRadius * 0.6;
    }
    for (let m = 0; m < p.moons; m++) p.moonAngles[m] += p.moonSpeeds[m];
    // Black hole absorption
    for (const bh of blackHoles) {
      if (dist(p, bh) < bh.r + p.r) {
        spawnParticles(p.x, p.y, 40, p.color, 4, 2, 2);
        planets.splice(planets.indexOf(p), 1);
        break;
      }
    }
  }
}

function drawPlanets() {
  for (const p of planets) {
    // Orbit path
    if (p.orbitHost && stars.includes(p.orbitHost)) {
      ctx.save();
      ctx.globalAlpha = 0.1;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 0.5;
      ctx.setLineDash([3, 8]);
      ctx.beginPath();
      ctx.ellipse(p.orbitHost.x, p.orbitHost.y, p.orbitRadius, p.orbitRadius * 0.6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Atmosphere glow
    if (p.atmosphere) {
      const atmoGrad = ctx.createRadialGradient(p.x, p.y, p.r, p.x, p.y, p.r * 2.5);
      atmoGrad.addColorStop(0, p.color + '44');
      atmoGrad.addColorStop(1, 'transparent');
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = atmoGrad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Rings
    if (p.ringChance) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.axialTilt);
      ctx.scale(1, 0.3);
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = p.ringColor;
      ctx.lineWidth = 3;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 2.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 2.7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Planet body
    const bodyGrad = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, 0, p.x, p.y, p.r);
    bodyGrad.addColorStop(0, '#ffffff88');
    bodyGrad.addColorStop(0.4, p.color);
    bodyGrad.addColorStop(1, p.color + '88');
    ctx.save();
    ctx.shadowColor = p.color;
    ctx.shadowBlur = p.r * 2;
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Moons
    for (let m = 0; m < p.moons; m++) {
      const mx = p.x + Math.cos(p.moonAngles[m]) * (p.r * 2.5 + m * 8);
      const my = p.y + Math.sin(p.moonAngles[m]) * (p.r * 2.5 + m * 8) * 0.6;
      ctx.save();
      ctx.fillStyle = '#aaaaaa';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.arc(mx, my, p.r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

// ─── COMETS ──────────────────────────────────────────────────
function createComet(x, y) {
  const angle = rand(0, Math.PI * 2);
  const spd = rand(3, 8);
  comets.push({
    x, y,
    vx: Math.cos(angle) * spd,
    vy: Math.sin(angle) * spd,
    r: rand(3, 8),
    color: '#ffd60a',
    trail: [],
    maxTrail: 40,
    alive: true,
  });
  showNotif('☄️ KOMETA WYSTRZELONA', '#ffd60a');
}

function updateComets() {
  for (let i = comets.length - 1; i >= 0; i--) {
    const c = comets[i];
    c.trail.unshift({ x: c.x, y: c.y });
    if (c.trail.length > c.maxTrail) c.trail.pop();
    // Gravity from stars
    for (const s of stars) {
      const d = dist(c, s);
      if (d < 300 && d > s.r) {
        const angle = Math.atan2(s.y - c.y, s.x - c.x);
        const force = (s.mass * 0.002) / (d * 0.05);
        c.vx += Math.cos(angle) * force;
        c.vy += Math.sin(angle) * force;
      }
      if (d < s.r + c.r) {
        triggerSupernova(s.x, s.y, s.r * 2);
        stars.splice(stars.indexOf(s), 1);
        comets.splice(i, 1);
        break;
      }
    }
    // Gravity from black holes
    for (const bh of blackHoles) {
      const d = dist(c, bh);
      if (d < 400) {
        const angle = Math.atan2(bh.y - c.y, bh.x - c.x);
        const force = bh.mass * 0.0005 / (d * 0.02);
        c.vx += Math.cos(angle) * force;
        c.vy += Math.sin(angle) * force;
      }
      if (d < bh.r + c.r && comets[i]) {
        comets.splice(i, 1);
        break;
      }
    }
    if (!comets[i]) continue;
    c.x += c.vx;
    c.y += c.vy;
    // Tail particles
    if (Math.random() < 0.6) {
      spawnParticles(c.x, c.y, 2, '#ffd60a', rand(0.3, 1), 1.0, rand(0.5, 1.5));
    }
    // Off screen = remove
    if (c.x < -200 || c.x > W + 200 || c.y < -200 || c.y > H + 200) {
      comets.splice(i, 1);
    }
  }
}

function drawComets() {
  for (const c of comets) {
    // Trail
    for (let t = 0; t < c.trail.length; t++) {
      const alpha = (1 - t / c.trail.length) * 0.8;
      const size = c.r * (1 - t / c.trail.length);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = t < 5 ? '#ffffff' : c.color;
      ctx.shadowColor = c.color;
      ctx.shadowBlur = size * 3;
      ctx.beginPath();
      ctx.arc(c.trail[t].x, c.trail[t].y, Math.max(0.5, size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Head
    ctx.save();
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = c.r * 5;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ─── NEBULAE ─────────────────────────────────────────────────
function createNebula(x, y) {
  const colors = ['#ff006e','#00f5ff','#9b30ff','#ff4400','#39ff14','#ffd60a'];
  nebulae.push({
    x, y,
    r: rand(80, 180),
    color: colors[randInt(0, colors.length)],
    alpha: 0.0,
    maxAlpha: rand(0.06, 0.14),
    growing: true,
    age: 0,
    maxAge: rand(500, 1200),
    rotation: rand(0, Math.PI * 2),
    clouds: Array.from({length: 8}, () => ({
      dx: rand(-1, 1), dy: rand(-1, 1),
      r: rand(0.4, 1.0),
      phase: rand(0, Math.PI * 2),
    })),
  });
  showNotif('🌌 MGŁAWICA UFORMOWANA', '#9b30ff');
}

function updateNebulae() {
  for (let i = nebulae.length - 1; i >= 0; i--) {
    const n = nebulae[i];
    n.age++;
    if (n.growing) {
      n.alpha = Math.min(n.maxAlpha, n.alpha + 0.002);
      if (n.alpha >= n.maxAlpha) n.growing = false;
    } else {
      if (n.age > n.maxAge) n.alpha -= 0.001;
    }
    if (n.alpha <= 0 && !n.growing) nebulae.splice(i, 1);
  }
}

function drawNebulae() {
  for (const n of nebulae) {
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.rotate(n.rotation + n.age * 0.0003);
    for (const cloud of n.clouds) {
      const cx = cloud.dx * n.r * 0.5 + Math.sin(n.age * 0.002 + cloud.phase) * 10;
      const cy = cloud.dy * n.r * 0.5 + Math.cos(n.age * 0.002 + cloud.phase) * 8;
      const cr = n.r * cloud.r;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
      grad.addColorStop(0, n.color + 'ff');
      grad.addColorStop(0.5, n.color + '88');
      grad.addColorStop(1, 'transparent');
      ctx.globalAlpha = n.alpha;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

// ─── BACKGROUND ──────────────────────────────────────────────
function drawBackground() {
  ctx.fillStyle = '#00000a';
  ctx.fillRect(0, 0, W, H);

  // Milky way band
  const mwGrad = ctx.createLinearGradient(W * 0.1, 0, W * 0.9, H);
  mwGrad.addColorStop(0, 'transparent');
  mwGrad.addColorStop(0.3, 'rgba(100,80,200,0.04)');
  mwGrad.addColorStop(0.5, 'rgba(150,120,255,0.07)');
  mwGrad.addColorStop(0.7, 'rgba(100,80,200,0.04)');
  mwGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = mwGrad;
  ctx.fillRect(0, 0, W, H);

  // Background stars
  for (const bs of bgStars) {
    bs.twinkleOffset += bs.twinkleSpeed;
    const tw = 0.5 + 0.5 * Math.sin(bs.twinkleOffset);
    ctx.save();
    ctx.globalAlpha = bs.alpha * tw;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(bs.x, bs.y, bs.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ─── HUD UPDATE ──────────────────────────────────────────────
let hudTimer = 0;
function updateHUD() {
  if (++hudTimer < 6) return; hudTimer = 0;
  document.getElementById('s-stars').textContent = stars.length;
  document.getElementById('s-planets').textContent = planets.length;
  document.getElementById('s-comets').textContent = comets.length;
  document.getElementById('s-bh').textContent = blackHoles.length;
  document.getElementById('s-parts').textContent = particles.length;
  document.getElementById('s-mass').textContent = Math.round(totalMass);
  document.getElementById('b-stars').style.width = Math.min(100, stars.length * 5) + '%';
  document.getElementById('b-planets').style.width = Math.min(100, planets.length * 5) + '%';
  document.getElementById('b-comets').style.width = Math.min(100, comets.length * 10) + '%';
  document.getElementById('b-bh').style.width = Math.min(100, blackHoles.length * 20) + '%';
  document.getElementById('b-parts').style.width = Math.min(100, particles.length / 30) + '%';
  document.getElementById('hud-coords').innerHTML =
    `X: ${String(Math.round(mouseX)).padStart(4,'0')}<br>Y: ${String(Math.round(mouseY)).padStart(4,'0')}<br>FPS: ${fps}`;
}

// ─── NOTIFICATIONS ───────────────────────────────────────────
let notifTimeout;
function showNotif(text, color) {
  const el = document.getElementById('notif');
  el.textContent = text;
  el.style.color = color;
  el.style.opacity = '1';
  clearTimeout(notifTimeout);
  notifTimeout = setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.8s'; }, 1200);
}

// ─── TOOLBAR ─────────────────────────────────────────────────
document.querySelectorAll('.tool-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.tool === 'clear') {
      stars = []; planets = []; blackHoles = []; comets = []; particles = []; nebulae = []; shockwaves = []; totalMass = 0;
      showNotif('WSZECHŚWIAT WYCZYSZCZONY', '#ff006e');
      return;
    }
    document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    tool = btn.dataset.tool;
    const labels = { star:'⭐ GWIAZDA', supernova:'💥 SUPERNOWA', blackhole:'🌀 CZ. DZIURA', planet:'🪐 PLANETA', comet:'☄️ KOMETA', nebula:'🌌 MGŁAWICA' };
    const colors = { star:'var(--neon-blue)', supernova:'var(--neon-pink)', blackhole:'#9b30ff', planet:'var(--neon-green)', comet:'var(--neon-gold)', nebula:'#9b30ff' };
    const hm = document.getElementById('hud-mode');
    hm.textContent = labels[tool] || tool;
    hm.style.color = colors[tool] || 'white';
    hm.style.borderColor = colors[tool] || 'white';
  });
});

// ─── MOUSE / TOUCH ───────────────────────────────────────────
canvas.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  const ch = document.getElementById('crosshair');
  ch.style.left = mouseX + 'px';
  ch.style.top = mouseY + 'px';
});

canvas.addEventListener('click', e => {
  const x = e.clientX, y = e.clientY;
  if (tool === 'star') createStar(x, y);
  else if (tool === 'supernova') triggerSupernova(x, y, rand(40, 80));
  else if (tool === 'blackhole') createBlackHole(x, y);
  else if (tool === 'planet') createPlanet(x, y);
  else if (tool === 'comet') createComet(x, y);
  else if (tool === 'nebula') createNebula(x, y);
});

canvas.addEventListener('touchstart', e => {
  e.preventDefault();
  const t = e.touches[0];
  const x = t.clientX, y = t.clientY;
  if (tool === 'star') createStar(x, y);
  else if (tool === 'supernova') triggerSupernova(x, y, rand(40, 80));
  else if (tool === 'blackhole') createBlackHole(x, y);
  else if (tool === 'planet') createPlanet(x, y);
  else if (tool === 'comet') createComet(x, y);
  else if (tool === 'nebula') createNebula(x, y);
}, { passive: false });

// ─── FPS ─────────────────────────────────────────────────────
function calcFPS(now) {
  frameCount++;
  if (now - lastFpsTime > 1000) {
    fps = Math.round(frameCount * 1000 / (now - lastFpsTime));
    frameCount = 0;
    lastFpsTime = now;
  }
}

// ─── MAIN LOOP ───────────────────────────────────────────────
function loop(now) {
  calcFPS(now);
  drawBackground();
  updateNebulae(); drawNebulae();
  updateShockwaves(); drawShockwaves();
  updateStars(); drawStars();
  updateBlackHoles(); drawBlackHoles();
  updatePlanets(); drawPlanets();
  updateComets(); drawComets();
  updateParticles(); drawParticles();
  updateHUD();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ─── INITIAL SCENE ───────────────────────────────────────────
setTimeout(() => {
  createStar(W * 0.3, H * 0.4);
  createStar(W * 0.6, H * 0.55);
  createStar(W * 0.5, H * 0.25);
  createNebula(W * 0.7, H * 0.3);
  setTimeout(() => { createPlanet(W * 0.3 + 100, H * 0.4); }, 300);
  setTimeout(() => { createComet(rand(100, W - 100), rand(100, H - 100)); }, 600);
}, 500);