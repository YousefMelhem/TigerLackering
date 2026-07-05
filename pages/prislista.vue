<script setup lang="ts">
import { Save } from 'lucide-vue-next'
import { paintParts } from '~/data/mock'

const rows = ref(paintParts.map((part) => ({ ...part })))

const sek = new Intl.NumberFormat('sv-SE', {
  style: 'currency',
  currency: 'SEK',
  maximumFractionDigits: 0
})
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
      <div>
        <h1 class="text-4xl font-extrabold">Prislista</h1>
        <p class="mt-2 max-w-2xl text-xl text-slate-300">
          Grundpriser per lackdel. Dessa värden ska senare sparas i MongoDB och användas för varje kalkyl.
        </p>
      </div>
      <button class="btn-primary"><Save :size="20" /> Spara priser</button>
    </section>

    <section class="panel overflow-hidden">
      <div class="grid grid-cols-[1fr_180px_180px_180px] gap-4 border-b border-line bg-panel2 px-5 py-4 font-mono uppercase tracking-[0.12em] text-blue-100">
        <span>Del</span>
        <span>Arbete</span>
        <span>Material %</span>
        <span>Material kr</span>
      </div>
      <div
        v-for="row in rows"
        :key="row.id"
        class="grid grid-cols-[1fr_180px_180px_180px] items-center gap-4 border-b border-line px-5 py-4 last:border-b-0"
      >
        <p class="font-semibold">{{ row.name }}</p>
        <input v-model.number="row.price" class="field h-11 font-mono" type="number" />
        <input v-model.number="row.materialRate" class="field h-11 font-mono" type="number" step="0.01" />
        <p class="font-mono text-blue-100">{{ sek.format(Math.round(row.price * row.materialRate)) }}</p>
      </div>
    </section>
  </div>
</template>
