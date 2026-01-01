<template>
  <div class="h-skeleton" :class="[`h-skeleton--${type}`]" :style="customStyle">
    <div class="h-skeleton__shimmer"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  type: { 
    type: String, 
    default: 'text',
    validator: v => ['text', 'avatar', 'card', 'image', 'button'].includes(v)
  },
  width: { type: String, default: '' },
  height: { type: String, default: '' }
});

const customStyle = computed(() => ({
  width: props.width || undefined,
  height: props.height || undefined
}));
</script>

<style scoped>
.h-skeleton {
  position: relative;
  overflow: hidden;
  background: var(--h-gray-100);
  border-radius: var(--h-radius-sm);
}

.h-skeleton__shimmer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.5) 50%,
    transparent 100%
  );
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* Types */
.h-skeleton--text {
  height: 16px;
  width: 100%;
  border-radius: var(--h-radius-sm);
}

.h-skeleton--avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.h-skeleton--card {
  width: 100%;
  height: 200px;
  border-radius: var(--h-radius-lg);
}

.h-skeleton--image {
  width: 100%;
  height: 160px;
  border-radius: var(--h-radius-md);
}

.h-skeleton--button {
  width: 100px;
  height: 40px;
  border-radius: var(--h-radius-sm);
}

/* Dark mode */
[data-theme="dark"] .h-skeleton {
  background: var(--h-gray-800);
}

[data-theme="dark"] .h-skeleton__shimmer {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 100%
  );
}
</style>
