<template>
  <div 
    class="h-card" 
    :class="[
      `h-card--${size}`,
      { 
        'h-card--interactive': interactive, 
        'h-card--glass': glass,
        'h-card--hover': hover
      }
    ]"
    @click="interactive && $emit('click', $event)"
  >
    <div v-if="$slots.header" class="h-card__header">
      <slot name="header" />
    </div>
    <div class="h-card__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="h-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  size: { 
    type: String, 
    default: 'default',
    validator: v => ['compact', 'default', 'expanded'].includes(v)
  },
  interactive: { type: Boolean, default: false },
  glass: { type: Boolean, default: false },
  hover: { type: Boolean, default: true }
});
defineEmits(['click']);
</script>

<style scoped>
.h-card {
  background: var(--h-bg-secondary);
  border-radius: var(--h-radius-lg);
  box-shadow: var(--h-shadow-soft);
  transition: all var(--h-duration-normal) var(--h-ease-out);
  overflow: hidden;
}

/* Sizes */
.h-card--compact {
  padding: var(--h-space-3);
}

.h-card--default {
  padding: var(--h-space-5);
}

.h-card--expanded {
  padding: var(--h-space-6);
}

/* Hover Effect */
.h-card--hover:hover {
  box-shadow: var(--h-shadow-medium);
  transform: translateY(-2px);
}

/* Interactive */
.h-card--interactive {
  cursor: pointer;
}

.h-card--interactive:active {
  transform: scale(0.98);
}

/* Glass Effect */
.h-card--glass {
  background: var(--h-glass-bg);
  backdrop-filter: var(--h-glass-blur);
  -webkit-backdrop-filter: var(--h-glass-blur);
  border: var(--h-glass-border);
}

/* Header */
.h-card__header {
  padding-bottom: var(--h-space-4);
  margin-bottom: var(--h-space-4);
  border-bottom: 1px solid var(--h-border-light);
}

/* Footer */
.h-card__footer {
  padding-top: var(--h-space-4);
  margin-top: var(--h-space-4);
  border-top: 1px solid var(--h-border-light);
}
</style>
