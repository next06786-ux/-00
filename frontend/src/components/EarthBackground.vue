<template>
  <div class="starfield-wrapper" :class="{ 'is-active': isActive }">
    <!-- 全局星河背景 -->
    <div class="starfield-bg"></div>
    
    <!-- 太空视角地球本体 -->
    <div class="earth-body"></div>
    
    <!-- 粒子Canvas层 -->
    <canvas ref="particleCanvas" class="particle-canvas"></canvas>
    
    <!-- 天际线光晕层 -->
    <div class="light-beam light-beam--1"></div>
    <div class="light-beam light-beam--2"></div>
    <div class="light-beam light-beam--3"></div>
    
    <!-- 丁达尔光束效果 -->
    <div class="tyndall-beams">
      <div class="tyndall-beam beam-1"></div>
      <div class="tyndall-beam beam-2"></div>
      <div class="tyndall-beam beam-3"></div>
      <div class="tyndall-beam beam-4"></div>
      <div class="tyndall-beam beam-5"></div>
      <div class="tyndall-smoke"></div>
    </div>
    
    <!-- 流星效果 -->
    <div class="meteor-shower">
      <div class="meteor"></div>
      <div class="meteor"></div>
      <div class="meteor"></div>
      <div class="meteor"></div>
      <div class="meteor"></div>
    </div>
    
    <!-- 闪烁星星Canvas -->
    <canvas ref="canvasRef" class="stars-canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  starCount: { type: Number, default: 80 },
  meteorCount: { type: Number, default: 5 }
});

const isActive = ref(false);
const canvasRef = ref(null);
const particleCanvas = ref(null);

let ctx = null;
let stars = [];
let animationId = null;
let particleAnimationId = null;

// 星星类 - 增强闪烁效果
class Star {
  constructor(canvas) {
    this.canvas = canvas;
    this.init();
  }
  
  init() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = 0.5 + Math.random() * 1.5;
    this.brightness = 0.1 + Math.random() * 0.6;
    this.twinkleSpeed = 0.01 + Math.random() * 0.03;
    this.twinklePhase = Math.random() * Math.PI * 2;
    // 随机颜色 - 蓝白色调
    this.colorType = Math.random();
  }
  
  update() {
    this.twinklePhase += this.twinkleSpeed;
    this.currentBrightness = this.brightness * (0.3 + 0.7 * Math.abs(Math.sin(this.twinklePhase)));
  }
  
  draw(ctx) {
    // 根据类型选择颜色
    let color;
    if (this.colorType > 0.7) {
      color = `rgba(150, 200, 255, ${this.currentBrightness})`; // 蓝色
    } else if (this.colorType > 0.4) {
      color = `rgba(200, 220, 255, ${this.currentBrightness})`; // 淡蓝
    } else {
      color = `rgba(255, 255, 255, ${this.currentBrightness})`; // 白色
    }
    
    // 绘制光晕
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.5, color.replace(this.currentBrightness.toString(), (this.currentBrightness * 0.3).toString()));
    gradient.addColorStop(1, 'transparent');
    
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // 绘制核心
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function initStars() {
  stars = [];
  for (let i = 0; i < props.starCount; i++) {
    stars.push(new Star(canvasRef.value));
  }
}

function animate() {
  if (!ctx || !canvasRef.value) return;
  
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height);
  
  stars.forEach(star => {
    star.update();
    star.draw(ctx);
  });
  
  animationId = requestAnimationFrame(animate);
}

function resizeCanvas() {
  if (!canvasRef.value) return;
  canvasRef.value.width = window.innerWidth;
  canvasRef.value.height = window.innerHeight;
  stars.forEach(s => { s.canvas = canvasRef.value; s.init(); });
}

// 粒子系统 - 地球边缘粒子效果
function initParticleCanvas() {
  const canvas = particleCanvas.value;
  if (!canvas) return;
  
  const pCtx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  
  function resizeParticleCanvas() {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    pCtx.scale(dpr, dpr);
  }
  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas);
  
  const particles = [];
  const orbitalParticles = [];
  
  const earthCenterX = window.innerWidth / 2;
  const earthRadius = Math.min(window.innerWidth * 1.6, 2500);
  const earthTopY = window.innerHeight * 0.55;
  const earthCenterY = earthTopY + earthRadius;
  
  // 创建边缘粒子
  function createEdgeParticles() {
    const count = 150;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 0.75) + (Math.random() * Math.PI * 0.5);
      const radiusOffset = (Math.random() - 0.5) * 40;
      
      particles.push({
        angle: angle,
        radius: earthRadius + radiusOffset,
        size: Math.random() * 2.5 + 0.8,
        alpha: Math.random() * 0.9 + 0.1,
        speed: (Math.random() - 0.5) * 0.0002,
        pulseSpeed: Math.random() * 0.015 + 0.008,
        pulsePhase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.3 ? 
          `rgba(${100 + Math.random() * 100}, ${180 + Math.random() * 50}, 255, ` :
          `rgba(${180 + Math.random() * 50}, ${220 + Math.random() * 35}, 255, `
      });
    }
  }
  
  // 创建轨道粒子
  function createOrbitalParticles() {
    const count = 80;
    for (let i = 0; i < count; i++) {
      const orbitRadius = earthRadius + 30 + Math.random() * 100;
      orbitalParticles.push({
        angle: Math.random() * Math.PI * 2,
        orbitRadius: orbitRadius,
        size: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        speed: 0.0003 + Math.random() * 0.0008,
        trail: []
      });
    }
  }
  
  createEdgeParticles();
  createOrbitalParticles();
  
  function animateParticles() {
    pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    
    // 绘制边缘粒子
    particles.forEach(p => {
      p.angle += p.speed;
      p.pulsePhase += p.pulseSpeed;
      
      const x = earthCenterX + Math.cos(p.angle) * p.radius;
      const y = earthCenterY - Math.sin(p.angle) * p.radius;
      
      if (y < earthTopY + 250 && y > 0) {
        const pulse = 0.5 + Math.sin(p.pulsePhase) * 0.5;
        const currentAlpha = p.alpha * pulse;
        
        const gradient = pCtx.createRadialGradient(x, y, 0, x, y, p.size * 4);
        gradient.addColorStop(0, p.color + currentAlpha + ')');
        gradient.addColorStop(0.4, p.color + (currentAlpha * 0.4) + ')');
        gradient.addColorStop(1, p.color + '0)');
        
        pCtx.beginPath();
        pCtx.arc(x, y, p.size * 4, 0, Math.PI * 2);
        pCtx.fillStyle = gradient;
        pCtx.fill();
        
        pCtx.beginPath();
        pCtx.arc(x, y, p.size, 0, Math.PI * 2);
        pCtx.fillStyle = p.color + currentAlpha + ')';
        pCtx.fill();
      }
    });
    
    // 绘制轨道粒子
    orbitalParticles.forEach(p => {
      p.angle += p.speed;
      
      const x = earthCenterX + Math.cos(p.angle) * p.orbitRadius;
      const y = earthCenterY - Math.sin(p.angle) * p.orbitRadius;
      
      if (y < earthTopY + 200 && y > 0) {
        p.trail.push({ x, y, alpha: p.alpha });
        if (p.trail.length > 10) p.trail.shift();
        
        p.trail.forEach((t, i) => {
          const trailAlpha = t.alpha * (i / p.trail.length) * 0.4;
          pCtx.beginPath();
          pCtx.arc(t.x, t.y, p.size * 0.6, 0, Math.PI * 2);
          pCtx.fillStyle = `rgba(150, 200, 255, ${trailAlpha})`;
          pCtx.fill();
        });
        
        pCtx.beginPath();
        pCtx.arc(x, y, p.size, 0, Math.PI * 2);
        pCtx.fillStyle = `rgba(180, 220, 255, ${p.alpha})`;
        pCtx.fill();
      }
    });
    
    particleAnimationId = requestAnimationFrame(animateParticles);
  }
  
  animateParticles();
}

onMounted(() => {
  isActive.value = true;
  
  // 初始化星星
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d');
    resizeCanvas();
    initStars();
    animate();
  }
  
  // 初始化粒子系统
  initParticleCanvas();
  
  window.addEventListener('resize', resizeCanvas);
});

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId);
  if (particleAnimationId) cancelAnimationFrame(particleAnimationId);
  window.removeEventListener('resize', resizeCanvas);
});
</script>

<style scoped>
.starfield-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  opacity: 0;
  transition: opacity 1s ease;
  overflow: hidden;
}

.starfield-wrapper.is-active {
  opacity: 1;
}

/* ===== 全局星河背景 ===== */
.starfield-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: #000000;
  overflow: hidden;
}

.starfield-bg::before,
.starfield-bg::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
}

.starfield-bg::before {
  background-image: 
    radial-gradient(1px 1px at 20px 30px, white, transparent),
    radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.8), transparent),
    radial-gradient(1px 1px at 50px 160px, rgba(255,255,255,0.6), transparent),
    radial-gradient(1px 1px at 90px 40px, white, transparent),
    radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.7), transparent),
    radial-gradient(1px 1px at 160px 120px, white, transparent),
    radial-gradient(1.5px 1.5px at 200px 50px, rgba(255,255,255,0.9), transparent),
    radial-gradient(1px 1px at 250px 180px, white, transparent),
    radial-gradient(1px 1px at 300px 90px, rgba(255,255,255,0.8), transparent),
    radial-gradient(1.5px 1.5px at 350px 140px, white, transparent),
    radial-gradient(1px 1px at 60px 110px, rgba(255,255,255,0.7), transparent),
    radial-gradient(1px 1px at 180px 60px, white, transparent),
    radial-gradient(1px 1px at 280px 140px, rgba(255,255,255,0.6), transparent),
    radial-gradient(1.5px 1.5px at 320px 30px, rgba(255,255,255,0.9), transparent),
    radial-gradient(1px 1px at 370px 100px, white, transparent);
  background-repeat: repeat;
  background-size: 400px 200px;
  animation: starfieldMove 120s linear infinite;
  opacity: 0.9;
}

.starfield-bg::after {
  background-image: 
    radial-gradient(2px 2px at 100px 50px, #4da6ff, transparent),
    radial-gradient(2px 2px at 200px 150px, #00c4cc, transparent),
    radial-gradient(2.5px 2.5px at 300px 100px, #8b5cf6, transparent),
    radial-gradient(2px 2px at 400px 200px, #ff6b35, transparent),
    radial-gradient(3px 3px at 500px 80px, #00b578, transparent),
    radial-gradient(2px 2px at 150px 180px, #ff69b4, transparent),
    radial-gradient(2.5px 2.5px at 350px 50px, #ffd700, transparent),
    radial-gradient(2px 2px at 450px 140px, #00d4ff, transparent),
    radial-gradient(3px 3px at 250px 90px, #a855f7, transparent),
    radial-gradient(2px 2px at 550px 160px, #22d3ee, transparent);
  background-repeat: repeat;
  background-size: 600px 300px;
  animation: starfieldMove 180s linear infinite reverse;
  opacity: 0.7;
}

@keyframes starfieldMove {
  from { transform: translateY(0) translateX(0); }
  to { transform: translateY(-200px) translateX(-100px); }
}


/* ===== 地球本体 ===== */
.earth-body {
  position: absolute;
  top: 55vh;
  left: 50%;
  transform: translateX(-50%);
  width: 320vw;
  height: 320vw;
  max-width: 5000px;
  max-height: 5000px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 0%,
    rgba(15, 30, 60, 0.5) 0%,
    rgba(8, 20, 45, 0.4) 15%,
    rgba(5, 12, 30, 0.3) 30%,
    rgba(2, 6, 18, 0.2) 50%,
    rgba(0, 0, 0, 0.1) 70%,
    transparent 90%
  );
  box-shadow:
    inset 0 1px 0 0 rgba(180, 220, 255, 0.9),
    inset 0 2px 0 0 rgba(140, 200, 255, 0.7),
    inset 0 4px 20px -2px rgba(100, 180, 255, 0.6),
    inset 0 8px 40px -4px rgba(80, 160, 255, 0.4),
    inset 0 15px 80px -8px rgba(60, 140, 255, 0.3),
    inset 0 30px 150px -15px rgba(50, 120, 220, 0.2),
    inset 0 60px 250px -30px rgba(40, 100, 200, 0.15),
    inset 0 100px 400px -50px rgba(30, 80, 180, 0.1),
    inset 0 150px 600px -75px rgba(25, 60, 150, 0.06);
  z-index: 1;
  pointer-events: none;
}

.earth-body::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-image: 
    radial-gradient(1.5px 1.5px at 8% 3%, rgba(120, 200, 255, 0.9), transparent),
    radial-gradient(1px 1px at 12% 5%, rgba(100, 180, 255, 0.7), transparent),
    radial-gradient(2px 2px at 18% 2%, rgba(150, 220, 255, 1), transparent),
    radial-gradient(1px 1px at 25% 4%, rgba(100, 180, 255, 0.8), transparent),
    radial-gradient(1.5px 1.5px at 32% 3%, rgba(80, 160, 255, 0.6), transparent),
    radial-gradient(2px 2px at 40% 2%, rgba(140, 210, 255, 0.9), transparent),
    radial-gradient(1px 1px at 48% 4%, rgba(100, 180, 255, 0.7), transparent),
    radial-gradient(1.5px 1.5px at 55% 3%, rgba(120, 200, 255, 0.8), transparent),
    radial-gradient(1px 1px at 62% 5%, rgba(80, 160, 255, 0.6), transparent),
    radial-gradient(2px 2px at 70% 2%, rgba(150, 220, 255, 1), transparent),
    radial-gradient(1px 1px at 78% 4%, rgba(100, 180, 255, 0.7), transparent),
    radial-gradient(1.5px 1.5px at 85% 3%, rgba(120, 200, 255, 0.8), transparent),
    radial-gradient(1px 1px at 92% 5%, rgba(80, 160, 255, 0.6), transparent);
  background-size: 100% 100%;
  animation: particleShimmer 4s ease-in-out infinite;
  opacity: 0.9;
}

.earth-body::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 0%,
    transparent 0%,
    transparent 30%,
    rgba(0, 0, 0, 0.2) 50%,
    rgba(0, 0, 0, 0.5) 70%,
    rgba(0, 0, 0, 0.8) 100%
  );
}

@keyframes particleShimmer {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 0.9; }
}

/* ===== 粒子Canvas层 ===== */
.particle-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}

/* ===== 天际线光晕层 ===== */
.light-beam {
  position: absolute;
  top: 55vh;
  left: 50%;
  transform: translateX(-50%);
  width: 320vw;
  height: 320vw;
  max-width: 5000px;
  max-height: 5000px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.light-beam--1 {
  box-shadow: 
    inset 0 1px 0 0 rgba(200, 230, 255, 1),
    inset 0 2px 0 0 rgba(150, 200, 255, 1),
    inset 0 4px 15px -2px rgba(100, 180, 255, 0.9),
    0 -2px 8px rgba(200, 230, 255, 1),
    0 -6px 20px rgba(150, 200, 255, 0.9),
    0 -15px 45px rgba(100, 180, 255, 0.7),
    0 -30px 80px rgba(80, 160, 255, 0.5),
    0 -50px 120px rgba(60, 140, 255, 0.3);
  animation: coreGlow 3s ease-in-out infinite;
}

.light-beam--2 {
  box-shadow: 
    inset 0 8px 0 0 rgba(80, 160, 255, 0.5),
    inset 0 15px 40px -8px rgba(60, 140, 255, 0.4),
    0 -30px 60px rgba(80, 160, 255, 0.4),
    0 -60px 120px rgba(60, 140, 255, 0.3),
    0 -100px 180px rgba(40, 120, 255, 0.2);
  animation: innerGlow 4s ease-in-out infinite 0.3s;
}

.light-beam--3 {
  box-shadow: 
    inset 0 20px 0 0 rgba(60, 130, 220, 0.35),
    inset 0 40px 80px -20px rgba(50, 120, 210, 0.25),
    0 -80px 160px rgba(60, 130, 220, 0.35),
    0 -140px 280px rgba(50, 120, 210, 0.25),
    0 -220px 400px rgba(40, 110, 200, 0.15),
    0 -320px 550px rgba(30, 90, 180, 0.08);
  animation: midGlow 5s ease-in-out infinite 0.6s;
  filter: blur(2px);
}

@keyframes coreGlow {
  0%, 100% { opacity: 1; filter: brightness(1); }
  50% { opacity: 0.92; filter: brightness(1.15); }
}

@keyframes innerGlow {
  0%, 100% { opacity: 0.95; }
  50% { opacity: 1; }
}

@keyframes midGlow {
  0%, 100% { opacity: 0.9; }
  33% { opacity: 1; }
  66% { opacity: 0.95; }
}


/* ===== 丁达尔光束效果 ===== */
.tyndall-beams {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  z-index: 5;
}

.tyndall-beam {
  position: absolute;
  left: -30%;
  height: 120px;
  width: 180%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.25) 0%,
    rgba(255, 255, 255, 0.15) 5%,
    rgba(220, 240, 255, 0.12) 15%,
    rgba(180, 220, 255, 0.1) 30%,
    rgba(150, 200, 255, 0.08) 50%,
    rgba(120, 180, 255, 0.05) 70%,
    rgba(100, 160, 255, 0.02) 85%,
    rgba(255, 255, 255, 0) 100%
  );
  transform-origin: left center;
  filter: blur(20px);
  animation: tyndallSwayHorizontal 6s ease-in-out infinite;
  mix-blend-mode: screen;
}

.tyndall-beam::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  height: 40%;
  width: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.3) 0%,
    rgba(255, 255, 255, 0.2) 10%,
    rgba(255, 255, 255, 0.12) 30%,
    rgba(255, 255, 255, 0.05) 60%,
    transparent 100%
  );
  filter: blur(12px);
}

.beam-1 {
  top: 5%;
  height: 150px;
  transform: rotate(8deg) skewY(-2deg);
  animation-delay: 0s;
  opacity: 0.5;
  --beam-rotate: 8deg;
  --beam-skew: -2deg;
  --beam-opacity: 0.5;
}

.beam-2 {
  top: 18%;
  height: 120px;
  transform: rotate(5deg) skewY(-1deg);
  animation-delay: -1.5s;
  opacity: 0.45;
  --beam-rotate: 5deg;
  --beam-skew: -1deg;
  --beam-opacity: 0.45;
}

.beam-3 {
  top: 32%;
  height: 140px;
  transform: rotate(2deg) skewY(0deg);
  animation-delay: -3s;
  opacity: 0.48;
  --beam-rotate: 2deg;
  --beam-skew: 0deg;
  --beam-opacity: 0.48;
}

.beam-4 {
  top: 48%;
  height: 100px;
  transform: rotate(-3deg) skewY(1deg);
  animation-delay: -0.8s;
  opacity: 0.4;
  --beam-rotate: -3deg;
  --beam-skew: 1deg;
  --beam-opacity: 0.4;
}

.beam-5 {
  top: 62%;
  height: 90px;
  transform: rotate(-6deg) skewY(2deg);
  animation-delay: -2.2s;
  opacity: 0.35;
  --beam-rotate: -6deg;
  --beam-skew: 2deg;
  --beam-opacity: 0.35;
}

@keyframes tyndallSwayHorizontal {
  0%, 100% {
    transform: rotate(var(--beam-rotate, 2deg)) skewY(var(--beam-skew, 0deg)) translateY(0);
    opacity: var(--beam-opacity, 0.45);
    filter: blur(20px);
  }
  25% {
    transform: rotate(calc(var(--beam-rotate, 2deg) + 2deg)) skewY(var(--beam-skew, 0deg)) translateY(10px);
    opacity: calc(var(--beam-opacity, 0.45) + 0.05);
    filter: blur(18px);
  }
  50% {
    transform: rotate(calc(var(--beam-rotate, 2deg) - 1deg)) skewY(var(--beam-skew, 0deg)) translateY(-8px);
    opacity: var(--beam-opacity, 0.45);
    filter: blur(22px);
  }
  75% {
    transform: rotate(calc(var(--beam-rotate, 2deg) + 1deg)) skewY(var(--beam-skew, 0deg)) translateY(5px);
    opacity: calc(var(--beam-opacity, 0.45) - 0.03);
    filter: blur(19px);
  }
}

/* 烟雾扩散效果 */
.tyndall-smoke {
  position: absolute;
  top: 10%;
  left: -20%;
  width: 60%;
  height: 80%;
  background: radial-gradient(
    ellipse 60% 80% at 20% 50%,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(220, 240, 255, 0.12) 15%,
    rgba(180, 220, 255, 0.08) 35%,
    rgba(150, 200, 255, 0.05) 55%,
    rgba(120, 180, 255, 0.02) 75%,
    transparent 100%
  );
  filter: blur(50px);
  animation: smokeFloat 10s ease-in-out infinite;
  mix-blend-mode: screen;
}

.tyndall-smoke::before {
  content: '';
  position: absolute;
  top: 15%;
  left: 5%;
  width: 80%;
  height: 70%;
  background: radial-gradient(
    ellipse 50% 70% at 15% 50%,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(200, 230, 255, 0.06) 30%,
    rgba(150, 200, 255, 0.03) 60%,
    transparent 100%
  );
  filter: blur(60px);
  animation: smokeFloat2 8s ease-in-out infinite reverse;
}

.tyndall-smoke::after {
  content: '';
  position: absolute;
  top: 30%;
  left: -10%;
  width: 150px;
  height: 150px;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.35) 0%,
    rgba(255, 255, 255, 0.2) 20%,
    rgba(220, 240, 255, 0.1) 50%,
    transparent 70%
  );
  filter: blur(25px);
  animation: lightPulse 4s ease-in-out infinite;
}

@keyframes smokeFloat {
  0%, 100% {
    transform: translateX(0) translateY(0) scale(1);
    opacity: 1;
  }
  33% {
    transform: translateX(40px) translateY(-30px) scale(1.15);
    opacity: 1.1;
  }
  66% {
    transform: translateX(-25px) translateY(20px) scale(0.95);
    opacity: 0.9;
  }
}

@keyframes smokeFloat2 {
  0%, 100% {
    transform: translateX(0) translateY(0) scale(1);
    opacity: 0.8;
  }
  50% {
    transform: translateX(30px) translateY(-15px) scale(1.1);
    opacity: 1;
  }
}

@keyframes lightPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.9;
  }
  50% {
    transform: scale(1.3);
    opacity: 1;
  }
}

.stars-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
}

/* ===== 流星效果 ===== */
.meteor-shower {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 4;
  overflow: hidden;
}

.meteor {
  position: absolute;
  width: 2px;
  height: 100px;
  background: linear-gradient(180deg, 
    rgba(255,255,255,0) 0%, 
    rgba(255,255,255,0.6) 30%,
    rgba(150,200,255,0.9) 60%,
    rgba(100,180,255,1) 100%
  );
  border-radius: 50%;
  animation: meteorFall 4s ease-in infinite;
  opacity: 0;
  filter: blur(0.5px);
  box-shadow: 
    0 0 6px rgba(150, 200, 255, 0.8),
    0 0 12px rgba(100, 180, 255, 0.5);
}

.meteor::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 0 10px white, 0 0 20px rgba(150, 200, 255, 0.8);
}

.meteor:nth-child(1) { left: 8%; animation-delay: 0s; height: 80px; }
.meteor:nth-child(2) { left: 22%; animation-delay: 2s; height: 120px; }
.meteor:nth-child(3) { left: 42%; animation-delay: 4s; height: 90px; }
.meteor:nth-child(4) { left: 68%; animation-delay: 6s; height: 110px; }
.meteor:nth-child(5) { left: 88%; animation-delay: 8s; height: 85px; }

@keyframes meteorFall {
  0% {
    transform: translateY(-150px) translateX(0) rotate(35deg);
    opacity: 0;
  }
  5% { opacity: 1; }
  60% { opacity: 1; }
  100% {
    transform: translateY(100vh) translateX(250px) rotate(35deg);
    opacity: 0;
  }
}

/* 减少动画偏好 */
@media (prefers-reduced-motion: reduce) {
  .starfield-wrapper {
    transition: none;
  }
}
</style>