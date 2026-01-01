<template>
  <span 
    class="h-badge" 
    :class="[`h-badge--${variant}`, `h-badge--${size}`]"
  >
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: { 
    type: String, 
    default: 'default',
    validator: v => ['default', 'primary', 'success', 'warning', 'error', 'info'].includes(v)
  },
  size: { 
    type: String, 
    default: 'md',
    validator: v => ['sm', 'md', 'lg'].includes(v)
  }
});
</script>

<style scoped>
.h-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--h-radius-full);
  font-weight: var(--h-font-weight-medium);
  white-space: nowrap;
}

/* Sizes */
.h-badge--sm {
  height: 20px;
  padding: 0 var(--h-space-2);
  font-size: 11px;
}

.h-badge--md {
  height: 24px;
  padding: 0 var(--h-space-3);
  font-size: var(--h-font-size-xs);
}

.h-badge--lg {
  height: 28px;
  padding: 0 var(--h-space-4);
  font-size: var(--h-font-size-sm);
}

/* Variants */
.h-badge--default {
  background: var(--h-bg-tertiary);
  color: var(--h-text-secondary);
}

.h-badge--primary {
  background: rgba(0, 125, 255, 0.1);
  color: var(--h-primary);
}

.h-badge--success {
  background: rgba(0, 181, 120, 0.1);
  color: var(--h-accent-green);
}

.h-badge--warning {
  background: rgba(255, 107, 53, 0.1);
  color: var(--h-accent-orange);
}

.h-badge--error {
  background: rgba(250, 81, 81, 0.1);
  color: var(--h-accent-red);
}

.h-badge--info {
  background: rgba(0, 196, 204, 0.1);
  color: var(--h-secondary);
}
</style>
