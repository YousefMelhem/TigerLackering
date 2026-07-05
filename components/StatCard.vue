<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  label: string
  value: string
  helper?: string
  tone?: 'blue' | 'orange' | 'green'
  icon?: Component
}>()
</script>

<template>
  <div class="panel p-5">
    <div class="mb-5 flex items-center justify-between">
      <p class="mono-label">{{ label }}</p>
      <component
        :is="icon"
        v-if="icon"
        :size="22"
        :class="tone === 'orange' ? 'text-orange-300' : tone === 'green' ? 'text-mint' : 'text-blue-200'"
      />
    </div>
    <div class="flex items-end gap-2">
      <p class="font-mono text-5xl font-bold leading-none text-blue-100">{{ value }}</p>
      <p v-if="helper" class="pb-1 font-mono text-lg text-slate-300">{{ helper }}</p>
    </div>
  </div>
</template>
