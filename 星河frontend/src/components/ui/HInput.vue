<template>
  <div class="h-input-wrapper" :class="{ 'h-input--error': error, 'h-input--disabled': disabled }">
    <label v-if="label" class="h-input__label">{{ label }}</label>
    <div class="h-input__container">
      <span v-if="prefixIcon" class="h-input__prefix">{{ prefixIcon }}</span>
      <input
        v-if="type !== 'textarea'"
        class="h-input"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
      />
      <textarea
        v-else
        class="h-input h-input--textarea"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :rows="rows"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
      ></textarea>
      <span v-if="suffixIcon" class="h-input__suffix">{{ suffixIcon }}</span>
    </div>
    <p v-if="error && errorMessage" class="h-input__error">{{ errorMessage }}</p>
    <p v-if="hint && !error" class="h-input__hint">{{ hint }}</p>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  type: { type: String, default: 'text' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  error: { type: Boolean, default: false },
  errorMessage: { type: String, default: '' },
  hint: { type: String, default: '' },
  prefixIcon: { type: String, default: '' },
  suffixIcon: { type: String, default: '' },
  rows: { type: Number, default: 4 }
});
defineEmits(['update:modelValue', 'focus', 'blur']);
</script>

<style scoped>
.h-input-wrapper {
  width: 100%;
}

.h-input__label {
  display: block;
  margin-bottom: var(--h-space-2);
  font-size: var(--h-font-size-sm);
  font-weight: var(--h-font-weight-medium);
  color: var(--h-text-primary);
}

.h-input__container {
  position: relative;
  display: flex;
  align-items: center;
}

.h-input {
  width: 100%;
  height: 44px;
  padding: 0 var(--h-space-4);
  border: 1px solid var(--h-border-default);
  border-radius: var(--h-radius-sm);
  font-family: var(--h-font-family);
  font-size: var(--h-font-size-base);
  color: var(--h-text-primary);
  background: var(--h-bg-secondary);
  transition: all var(--h-duration-fast) var(--h-ease-out);
  outline: none;
}

.h-input::placeholder {
  color: var(--h-text-tertiary);
}

.h-input:focus {
  border-color: var(--h-primary);
  box-shadow: var(--h-shadow-glow-primary);
}

.h-input--textarea {
  height: auto;
  padding: var(--h-space-3) var(--h-space-4);
  resize: vertical;
  min-height: 100px;
}

/* Error State */
.h-input--error .h-input {
  border-color: var(--h-accent-red);
}

.h-input--error .h-input:focus {
  box-shadow: var(--h-shadow-glow-error);
}

.h-input__error {
  margin: var(--h-space-1) 0 0;
  font-size: var(--h-font-size-xs);
  color: var(--h-accent-red);
}

.h-input__hint {
  margin: var(--h-space-1) 0 0;
  font-size: var(--h-font-size-xs);
  color: var(--h-text-tertiary);
}

/* Disabled State */
.h-input--disabled .h-input {
  background: var(--h-bg-tertiary);
  cursor: not-allowed;
  opacity: 0.6;
}

/* Prefix/Suffix Icons */
.h-input__prefix,
.h-input__suffix {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: var(--h-text-tertiary);
  pointer-events: none;
}

.h-input__prefix {
  left: 0;
}

.h-input__suffix {
  right: 0;
}

.h-input__container:has(.h-input__prefix) .h-input {
  padding-left: 44px;
}

.h-input__container:has(.h-input__suffix) .h-input {
  padding-right: 44px;
}
</style>
