<template>
  <div class="starfield-wrapper" :class="{ 'is-active': isActive }">
    <!-- 纯黑背景 -->
    <div class="black-bg"></div>
    
    <!-- 地球弧形 - 使用巨大圆形的上边缘 -->
    <div class="earth-curve">
      <div class="earth-surface"></div>
      <div class="earth-glow-ring"></div>
    </div>
    
    <!-- 微弱星星 -->
    <canvas ref="canvasRef" class="stars-canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  starCount: { type: Number, default: 30 }
});

const isActive = ref(false);
const canvasRef = ref(null);

let ctx = null;
let stars = [];
let animationId = null;

class Star {
  constructor(canvas) {
    this.canvas = canvas;
    this.init();
  }
  
  init() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = 0.3 + Math.random() * 0.6;
    this.brightness = 0.03 + Math.random() * 0.1;
    this.twinkleSpeed = 0.003 + Math.random() * 0.008;
    this.twinklePhase = Math.random() * Math.PI * 2;
  }
  
  update() {
    this.twinklePhase += this.twinkleSpeed;
    this.currentBrightness = this.brightness * (0.5 + 0.5 * Math.sin(this.twinklePhase));
  }
  
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.currentBrightness})`;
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

onMounted(() => {
  isActive.value = true;
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d');
    resizeCanvas();
    initStars();
    animate();
  }
  window.addEventListener('resize', resizeCanvas);
});

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId);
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

/* 纯黑背景 */
.black-bg {
  position: absolute;
  inset: 0;
  background: #000000;
  z-index: 1;
}

/* 地球弧形容器 */
.earth-curve {
  position: absolute;
  bottom: -80%;
  left: 50%;
  transform: translateX(-50%);
  width: 180%;
  height: 180%;
  border-radius: 50%;
  z-index: 2;
  overflow: visible;
}

/* 地球表面 */
.earth-surface {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(
    circle at 50% 50%,
    #2a5580 0%,
    #1a4570 30%,
    #0d2a45 60%,
    #051829 100%
  );
}

/* 地球发光边缘 */
.earth-glow-ring {
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  background: transparent;
  box-shadow: 
    inset 0 0 30px rgba(100, 180, 255, 0.6),
    inset 0 0 60px rgba(80, 150, 255, 0.4),
    0 0 40px rgba(100, 180, 255, 0.5),
    0 0 80px rgba(80, 150, 255, 0.3);
}

.stars-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
}

/* 减少动画偏好 */
@media (prefers-reduced-motion: reduce) {
  .starfield-wrapper {
    transition: none;
  }
}
</style>
