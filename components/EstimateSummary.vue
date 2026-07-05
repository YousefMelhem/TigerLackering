<script setup lang="ts">
import { FileText, Send } from 'lucide-vue-next'
import { paintParts } from '~/data/mock'
import type { PaintPartId } from '~/types/domain'

const props = defineProps<{
  selectedIds: PaintPartId[]
  laborSubtotal: number
  materialSubtotal: number
  vat: number
  total: number
}>()

const selectedParts = computed(() => paintParts.filter((part) => props.selectedIds.includes(part.id)))

const sek = new Intl.NumberFormat('sv-SE', {
  style: 'currency',
  currency: 'SEK',
  maximumFractionDigits: 0
})
</script>

<template>
  <aside class="panel overflow-hidden">
    <div class="border-b border-line bg-panel2 p-5">
      <p class="text-lg font-semibold">Lackeringsprotokoll</p>
      <p class="mono-label mt-1">Kostnad och valda delar</p>
    </div>

    <div class="min-h-[280px] p-5">
      <div v-if="selectedParts.length" class="space-y-3">
        <div
          v-for="part in selectedParts"
          :key="part.id"
          class="flex items-center justify-between gap-4 rounded border border-line bg-navy px-3 py-3"
        >
          <span>{{ part.name }}</span>
          <span class="font-mono text-blue-100">{{ sek.format(part.price) }}</span>
        </div>
      </div>
      <div v-else class="grid min-h-[220px] place-items-center text-center text-slate-400">
        <div>
          <FileText class="mx-auto mb-4 text-slate-500" :size="48" />
          <p class="mono-label text-slate-400">Inga delar valda</p>
          <p class="mt-2 text-sm">Klicka på bilens delar för att skapa kalkylen.</p>
        </div>
      </div>
    </div>

    <div class="space-y-3 border-t border-line bg-navy p-5 font-mono">
      <div class="flex justify-between">
        <span>Arbetskostnad</span>
        <strong>{{ sek.format(laborSubtotal) }}</strong>
      </div>
      <div class="flex justify-between">
        <span>Material</span>
        <strong>{{ sek.format(materialSubtotal) }}</strong>
      </div>
      <div class="flex justify-between">
        <span>Moms 25%</span>
        <strong>{{ sek.format(vat) }}</strong>
      </div>
      <div class="border-t border-line pt-3 text-lg">
        <div class="flex justify-between">
          <span>Totalt inkl. moms</span>
          <strong class="text-blue-100">{{ sek.format(total) }}</strong>
        </div>
      </div>
      <button class="btn-warn mt-4 w-full">
        Skapa offert
        <Send :size="19" />
      </button>
    </div>
  </aside>
</template>
