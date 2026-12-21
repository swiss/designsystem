<template>
  <component
    :is="isClickable ? 'button' : 'div'"
    :class="classes"
    @click="
      () => {
        if (isClickable && !disabled) badgeClicked()
      }
    "
  >
    <SvgIcon v-if="iconLeft" :icon="iconLeft" class="badge__icon-left" />
    <span class="badge__text">{{ label }}</span>
    <button
      v-if="removable"
      type="button"
      class="badge__remove"
      :aria-label="removeText"
      :title="removeText"
      :disabled="disabled"
      @click="badgeRemoved()"
    >
      <SvgIcon icon="Cancel" class="badge__icon icon--Cancel" />
    </button>
    <SvgIcon
      v-else-if="icon"
      :icon="icon"
      :class="`icon--${icon}`"
      class="badge__icon"
    />
  </component>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import SvgIcon from '../components/SvgIcon.vue';

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: () => 'gray',
    validator: (prop) =>
      [
        'info',
        'error',
        'warning',
        'success',
        'gray',
        'red',
        'yellow',
        'orange',
        'green',
        'blue',
        'indigo',
        'purple',
        'pink',
        'indigo',
        'negative',
      ].includes(prop as string),
  },
  size: {
    type: String,
    default: () => 'base',
    validator: (prop) => ['base', 'sm'].includes(prop as string),
  },
  icon: {
    type: String,
    default: () => undefined,
  },
  iconLeft: {
    type: String,
    default: () => undefined,
  },
  badgeClicked: {
    type: Function as PropType<() => void>,
    default: () => () => {},
  },
  clickable: {
    type: Boolean,
    default: () => false,
  },
  disabled: {
    type: Boolean,
    default: () => false,
  },
  removable: {
    type: Boolean,
    default: () => false,
  },
  removeLabel: {
    type: String,
    default: () => undefined,
  },
  badgeRemoved: {
    type: Function as PropType<() => void>,
    default: () => () => {},
  },
})

const isClickable = computed(() => props.clickable && !props.removable)

const removeText = computed(() => props.removeLabel || `Remove ${props.label}`)

const classes = computed(() => {
  let base = 'badge '
  if (props.color) base += `badge--${props.color} `
  if (props.size) base += `badge--${props.size} `
  if (props.icon || props.removable) base += `badge--icon `
  if (isClickable.value && !props.disabled) base += `badge--clickable`
  if (props.disabled) base += ` badge--disabled`
  return base
})
</script>
