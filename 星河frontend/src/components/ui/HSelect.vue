<template>
  <div class="h-select-wrapper" :class="{ 'h-select--error': error, 'h-select--disabled': disabled }">
    <label v-if="label" class="h-select__label">{{ label }}</label>
    <div class="h-select__container">
      <select
        class="h-select"
        :value="modelValue"
        :disabled="disabled"
        @change="$emit('update:modelValue', $event.target.value)"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="opt in options" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
      <span class="h-select__arrow">▼</span>
    </div>
    <p v-if="error && errorMessage" class="h-select__error">{{ errorMessage }}</p>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array, default: () => [] },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  error: { type: Boolean, default: false },
  errorMessage: { type: String, default: '' }
});
defineEmits(['update:modelValue']);
</script>

<style scoped>
.h-select-wrapper {
  width: 100%;
}

.h-select__label {
  display: block;
  margin-bottom: var(--h-space-2);
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: var(--h-text-primary);
}

.h-select__container {
  position: relative;
}

.h-select {
  width: 100%;
  height: 44px;
  padding: 0 var(--h-space-10) 0 var(--h-space-4);
  border: 1px solid var(--h-border-default);
  border-radius: var(--h-radius-sm);
  font-family: var(--h-font-family);
  font-size: var(--h-font-size-base);
  color: var(--h-text-primary);
  background: var(--h-bg-secondary);
  cursor: pointer;
  appearance: none;
  transition: all var(--h-duration-fast) var(--h-ease-out);
  outline: none;
}

.h-select:focus {
  border-color: var(--h-primary);
  box-shadow: var(--h-shadow-glow-primary);
}

.h-select__arrow {
  position: absolute;
  right: var(--h-space-4);
  top: 50%;
  transform: translateY(-50%);
  font-size: 10px;
  color: var(--h-text-tertiary);
  pointer-events: none;
}

/* Error State */
.h-select--error .h-select {
  border-color: var(--h-accent-red);
}

.h-select__error {
  margin: var(--h-space-1) 0 0;
  font-size: var(--h-font-size-xs);
  color: var(--h-accent-red);
}

/* Disabled State */
.h-select--disabled .h-select {
  background: var(--h-bg-tertiary);
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
