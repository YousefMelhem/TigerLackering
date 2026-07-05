<script setup lang="ts">
import type { BodyTemplate, PaintPartId } from '~/types/domain'

const props = defineProps<{
  selectedIds: PaintPartId[]
  template: BodyTemplate
}>()

const emit = defineEmits<{
  toggle: [id: PaintPartId]
}>()

const templateLabel: Record<BodyTemplate, string> = {
  halvkombi: 'Halvkombi',
  sedan: 'Sedan',
  kombi: 'Kombi',
  suv: 'SUV',
  transportbil: 'Transportbil'
}

const isSelected = (id: PaintPartId) => props.selectedIds.includes(id)
</script>

<template>
  <div class="panel p-5">
    <div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 class="text-xl font-semibold">Karossvisualisering</h2>
        <p class="mono-label mt-2">Välj lackdelar för kalkyl</p>
      </div>
      <span class="mono-label text-blue-200">{{ templateLabel[template] }}</span>
    </div>

    <div class="relative min-h-[360px] overflow-hidden rounded border border-line bg-navy">
      <svg viewBox="0 0 960 390" class="absolute inset-0 h-full w-full" role="img" aria-label="Interaktiv bilkaross">
        <defs>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="480" cy="285" rx="360" ry="44" fill="#070d1a" opacity="0.72" />

        <g stroke="#4a5870" stroke-width="2">
          <path
            d="M180 245 L220 168 L325 118 L604 118 L742 160 L806 215 L845 245 Z"
            fill="#1d293e"
            opacity="0.94"
          />
          <path d="M324 118 L388 168 L635 168 L604 118 Z" fill="#26324a" />
          <path d="M388 168 L388 245" />
          <path d="M500 168 L500 245" />
          <path d="M635 168 L660 245" />
        </g>

        <g class="cursor-pointer" stroke="#7f8da8" stroke-width="2">
          <path
            :class="isSelected('frontBumper') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M742 205 L845 245 L802 245 L720 230 Z"
            @click="emit('toggle', 'frontBumper')"
          />
          <path
            :class="isSelected('hood') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M604 118 L742 160 L720 230 L635 168 Z"
            @click="emit('toggle', 'hood')"
          />
          <path
            :class="isSelected('leftFrontDoor') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M500 168 L635 168 L660 245 L500 245 Z"
            @click="emit('toggle', 'leftFrontDoor')"
          />
          <path
            :class="isSelected('leftRearDoor') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M388 168 L500 168 L500 245 L388 245 Z"
            @click="emit('toggle', 'leftRearDoor')"
          />
          <path
            :class="isSelected('roof') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M324 118 L604 118 L635 168 L388 168 Z"
            @click="emit('toggle', 'roof')"
          />
          <path
            :class="isSelected('rearQuarter') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M220 168 L324 118 L388 168 L388 245 L180 245 Z"
            @click="emit('toggle', 'rearQuarter')"
          />
          <path
            :class="isSelected('rearBumper') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M140 225 L180 245 L230 245 L220 195 L158 204 Z"
            @click="emit('toggle', 'rearBumper')"
          />
          <path
            :class="isSelected('tailgate') ? 'fill-blue text-blue' : 'fill-panel2'"
            d="M180 245 L220 168 L220 245 Z"
            @click="emit('toggle', 'tailgate')"
          />
        </g>

        <g fill="#071020" stroke="#5d6a83" stroke-width="2">
          <circle cx="292" cy="250" r="46" />
          <circle cx="714" cy="250" r="46" />
        </g>

        <g fill="#9ebcff" filter="url(#softGlow)">
          <circle v-for="id in selectedIds" :key="id" cx="30" cy="30" r="0" />
        </g>
      </svg>

      <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
        <div class="flex gap-3 font-mono uppercase tracking-[0.12em] text-blue-100">
          <span>Karossvy</span>
          <span>Delmarkering</span>
        </div>
        <div class="flex items-center gap-2 font-mono uppercase tracking-[0.12em] text-blue-100">
          <span class="size-3 rounded-full bg-blue-200"></span>
          Aktivt valläge
        </div>
      </div>
    </div>
  </div>
</template>
