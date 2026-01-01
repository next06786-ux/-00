<template>
  <button 
    class="h-btn"
    :class="[
      `h-btn--${variant}`,
      `h-btn--${size}`,
      { 'h-btn--loading': loading, 'h-btn--block': block, 'h-btn--icon-only': iconOnly }
    ]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="h-btn__spinner"></span>
    <span v-if="icon && !loading" class="h-btn__icon">{{ icon }}</span>
    <span v-if="!iconOnly" class="h-btn__text"><slot /></span>
  </button>
</template>

<script setup>
defineProps({
  variant: { 
    type: String, 
    default: 'primary',
    validator: v => ['primary', 'secondary', 'outline', 'ghost', 'danger', 'success'].includes(v)
  },
  size: { 
    type: String, 
    default: 'md',
    validator: v => ['sm', 'md', 'lg'].includes(v)
  },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  icon: { type: String, default: '' },
  iconOnly: { type: Boolean, default: false }
});
defineEmits(['click']);
</script>

<style scoped>
.h-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--h-space-2);
  border: none;
  border-radius: var(--h-radius-sm);
  font-family: var(--h-font-family);
  font-weight: var(--h-font-weight-medium);
  cursor: pointer;
  transition: all var(--h-duration-fast) var(--h-ease-out);
  white-space: nowrap;
  user-select: none;
  position: relative;
  overflow: hidden;
}

.h-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.h-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.h-btn--sm {
  height: 32px;
  padding: 0 var(--h-space-3);
  font-size: var(--h-font-size-sm);
}

.h-btn--md {
  height: 40px;
  padding: 0 var(--h-space-5);
  font-size: var(--h-font-size-sm);
}

.h-btn--lg {
  height: 48px;
  padding: 0 var(--h-space-6);
  font-size: var(--h-font-size-base);
}

/* Variants */
.h-btn--primary {
  background: var(--h-primary-gradient);
  color: var(--h-text-inverse);
  box-shadow: 0 2px 8px rgba(0, 125, 255, 0.25);
}

.h-btn--primary:hover:not(:disabled) {
  box-shadow: 0 4px 16px rgba(0, 125, 255, 0.35);
  filter: brightness(1.05);
}

.h-btn--secondary {
  background: var(--h-bg-tertiary);
  color: var(--h-text-primary);
}

.h-btn--secondary:hover:not(:disabled) {
  background: var(--h-gray-200);
}

.h-btn--outline {
  background: transparent;
  color: var(--h-primary);
  border: 1px solid var(--h-primary);
}

.h-btn--outline:hover:not(:disabled) {
  background: rgba(0, 125, 255, 0.08);
}

.h-btn--ghost {
  background: transparent;
  color: var(--h-text-secondary);
}

.h-btn--ghost:hover:not(:disabled) {
  background: var(--h-bg-tertiary);
  color: var(--h-text-primary);
}

.h-btn--danger {
  background: var(--h-accent-red);
  color: var(--h-text-inverse);
}

.h-btn--danger:hover:not(:disabled) {
  filter: brightness(1.1);
}

.h-btn--success {
  background: var(--h-accent-green);
  color: var(--h-text-inverse);
}

.h-btn--success:hover:not(:disabled) {
  filter: brightness(1.1);
}

/* Block */
.h-btn--block {
  width: 100%;
}

/* Icon Only */
.h-btn--icon-only.h-btn--sm { width: 32px; padding: 0; }
.h-btn--icon-only.h-btn--md { width: 40px; padding: 0; }
.h-btn--icon-only.h-btn--lg { width: 48px; padding: 0; }

/* Loading Spinner */
.h-btn__spinner {
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.h-btn--loading {
  pointer-events: none;
}
</style>
