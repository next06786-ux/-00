<template>
  <div 
    class="glow-card"
    :class="[`glow-card--${variant}`, { 'glow-card--hovering': isHovering }]"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @mousemove="handleMouseMove"
    :style="cardStyle"
    ref="cardRef"
  >
    <!-- 发光边框 -->
    <div class="glow-card__border" :style="borderStyle"></div>
    
    <!-- 光晕效果 -->
    <div class="glow-card__glow" :style="glowStyle"></div>
    
    <!-- 反光效果 -->
    <div class="glow-card__shine" :style="shineStyle"></div>
    
    <!-- 内容 -->
    <div class="glow-card__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'default', // default, primary, gradient, glass
    validator: (v) => ['default', 'primary', 'gradient', 'glass'].includes(v)
  },
  glowColor: {
    type: String,
    default: 'rgba(0, 125, 255, 0.5)'
  },
  intensity: {
    type: Number,
    default: 1
  },
  tiltMax: {
    type: Number,
    default: 10
  }
});

const cardRef = ref(null);
const isHovering = ref(false);
const mouseX = ref(0.5);
const mouseY = ref(0.5);
const rotateX = ref(0);
const rotateY = ref(0);

const cardStyle = computed(() => ({
  '--mouse-x': mouseX.value,
  '--mouse-y': mouseY.value,
  '--glow-color': props.glowColor,
  '--intensity': props.intensity,
  transform: isHovering.value 
    ? `perspective(1000px) rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg) translateZ(10px)`
    : 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)'
}));

const borderStyle = computed(() => ({
  opacity: isHovering.value ? 1 : 0,
  background: `radial-gradient(
    600px circle at ${mouseX.value * 100}% ${mouseY.value * 100}%,
    ${props.glowColor},
    transparent 40%
  )`
}));

const glowStyle = computed(() => ({
  opacity: isHovering.value ? props.intensity * 0.6 : 0,
  background: `radial-gradient(
    400px circle at ${mouseX.value * 100}% ${mouseY.value * 100}%,
    ${props.glowColor},
    transparent 40%
  )`
}));

const shineStyle = computed(() => ({
  opacity: isHovering.value ? 0.15 : 0,
  background: `linear-gradient(
    ${105 + (mouseX.value - 0.5) * 30}deg,
    transparent 40%,
    rgba(255, 255, 255, 0.8) 50%,
    transparent 60%
  )`
}));

function handleMouseEnter() {
  isHovering.value = true;
}

function handleMouseLeave() {
  isHovering.value = false;
  rotateX.value = 0;
  rotateY.value = 0;
}

function handleMouseMove(e) {
  if (!cardRef.value) return;
  
  const rect = cardRef.value.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  
  mouseX.value = x;
  mouseY.value = y;
  
  // 3D 倾斜效果
  rotateX.value = (y - 0.5) * -props.tiltMax;
  rotateY.value = (x - 0.5) * props.tiltMax;
}
</script>

<style scoped>
.glow-card {
  position: relative;
  background: var(--h-bg-secondary);
  border-radius: var(--h-radius-xl);
  overflow: hidden;
  transition: transform 0.15s ease-out, box-shadow 0.3s ease;
  will-change: transform;
}

.glow-card:hover {
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.15),
    0 0 60px rgba(var(--h-primary-rgb), 0.1);
}

/* 发光边框 */
.glow-card__border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 1;
}

/* 内部光晕 */
.glow-card__glow {
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 2;
}

/* 反光效果 */
.glow-card__shine {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 3;
}

/* 内容 */
.glow-card__content {
  position: relative;
  z-index: 4;
  height: 100%;
}

/* 变体样式 */
.glow-card--primary {
  background: linear-gradient(135deg, 
    rgba(0, 125, 255, 0.1) 0%, 
    rgba(0, 196, 204, 0.05) 100%
  );
  border: 1px solid rgba(0, 125, 255, 0.2);
}

.glow-card--gradient {
  background: linear-gradient(135deg, 
    var(--h-bg-secondary) 0%, 
    var(--h-bg-tertiary) 100%
  );
}

.glow-card--glass {
  background: var(--h-glass-bg);
  backdrop-filter: var(--h-glass-blur);
  -webkit-backdrop-filter: var(--h-glass-blur);
  border: var(--h-glass-border);
}

/* 悬停时的额外效果 */
.glow-card--hovering {
  z-index: 10;
}

.glow-card--hovering .glow-card__content {
  transform: translateZ(20px);
}
</style>
