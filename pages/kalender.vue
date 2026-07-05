<script setup lang="ts">
import { ChevronLeft, ChevronRight, Filter, Plus } from 'lucide-vue-next'

const days = [
  26, 27, 28, 29, 30, 1, 2,
  3, 4, 5, 6, 7, 8, 9,
  10, 11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30,
  31
]

const appointments: Record<number, string[]> = {
  2: ['09:00 Porsche 911 omlackering', '14:30 Audi R8 stötfångare'],
  5: ['08:00 Volvo V60 framdörr'],
  12: ['10:00 Ferrari 488 kulörmatchning'],
  15: ['11:00 Tesla Model 3 motorhuv', '15:00 VW Golf bakskärm'],
  23: ['09:00 Mercedes A-Klass två dörrar']
}
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <h1 class="text-4xl font-extrabold">Maj 2026</h1>
      <div class="flex flex-wrap gap-3">
        <button class="btn-ghost"><ChevronLeft :size="18" /> Föregående</button>
        <button class="btn-ghost">Idag</button>
        <button class="btn-ghost">Nästa <ChevronRight :size="18" /></button>
        <button class="btn-ghost"><Filter :size="18" /> Alla lackerare</button>
        <button class="btn-ghost">Månad</button>
        <button class="btn-primary">Vecka</button>
      </div>
    </section>

    <section class="panel relative overflow-hidden">
      <div class="grid grid-cols-7 border-b border-line bg-panel2 text-center font-mono uppercase tracking-[0.12em] text-blue-100">
        <div v-for="day in ['Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör', 'Sön']" :key="day" class="border-r border-line py-5 last:border-r-0">
          {{ day }}
        </div>
      </div>
      <div class="grid grid-cols-7">
        <div
          v-for="(day, index) in days"
          :key="`${day}-${index}`"
          class="min-h-[132px] border-b border-r border-line p-3 last:border-r-0"
          :class="index < 5 ? 'text-slate-600' : 'text-blue-50'"
        >
          <div class="font-mono text-xl" :class="day === 12 ? 'inline-grid size-9 place-items-center rounded-full bg-blue-200 text-navy' : ''">
            {{ day }}
          </div>
          <div class="mt-3 space-y-2">
            <div
              v-for="appointment in appointments[day] || []"
              :key="appointment"
              class="truncate rounded bg-safety px-2 py-1 text-sm font-semibold text-white"
            >
              {{ appointment }}
            </div>
          </div>
        </div>
      </div>
      <button class="absolute bottom-6 right-6 grid size-14 place-items-center rounded bg-safety text-white shadow-xl">
        <Plus :size="30" />
      </button>
    </section>
  </div>
</template>
