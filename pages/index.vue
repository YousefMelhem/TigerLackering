<script setup lang="ts">
import { CalendarCheck, CircleDollarSign, SprayCan, Wrench } from 'lucide-vue-next'

const activity = [
  ['ABC123', 'Mercedes A 180', 'Två dörrar + klarlack', 'Pågår', 'M. Rossi'],
  ['DEF456', 'Volvo V60', 'Stötfångare fram', 'Planerad', 'D. Vance'],
  ['GHI789', 'Tesla Model 3', 'Motorhuv + polering', 'Offert skickad', 'J. Chen'],
  ['JKL012', 'VW Golf', 'Bakskärm', 'Klar', 'M. Rossi']
]

const schedule = [
  ['09:00', 'Box 1: Intag', 'Mercedes A 180 | färgkontroll'],
  ['10:30', 'Box 3: Grundarbete', 'Volvo V60 | plastreparation'],
  ['13:00', 'Akut: Kulörmatchning', 'Tesla Model 3 | vit pärleffekt'],
  ['15:45', 'Leveranskontroll', 'VW Golf | slutbesiktning']
]
</script>

<template>
  <div class="grid gap-6 xl:grid-cols-[1fr_360px]">
    <div class="space-y-6">
      <section class="panel p-6">
        <h1 class="text-4xl font-extrabold">Verkstadspuls</h1>
        <p class="mt-3 max-w-2xl text-xl text-slate-300">
          Lackverkstaden kör på 94% beläggning. Tre fordon väntar på kulörmatchning inför eftermiddagspasset.
        </p>
        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <StatCard label="Genomströmning" value="14/20" helper="idag" :icon="SprayCan" />
          <StatCard label="Intäkt 24h" value="128k" helper="kr" tone="green" :icon="CircleDollarSign" />
        </div>
      </section>

      <section class="panel overflow-hidden">
        <div class="flex items-center justify-between border-b border-line p-5">
          <h2 class="text-2xl font-bold">Senaste lackärenden</h2>
          <NuxtLink to="/intag" class="font-mono text-blue-200">Nytt intag -></NuxtLink>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full min-w-[760px] text-left">
            <thead class="bg-panel2 font-mono uppercase tracking-[0.12em] text-blue-100">
              <tr>
                <th class="px-5 py-4">Regnr</th>
                <th class="px-5 py-4">Bilmodell</th>
                <th class="px-5 py-4">Lackeringsjobb</th>
                <th class="px-5 py-4">Status</th>
                <th class="px-5 py-4">Ansvarig</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in activity" :key="row[0]" class="border-t border-line">
                <td class="px-5 py-5 font-mono text-blue-100">{{ row[0] }}</td>
                <td class="px-5 py-5">{{ row[1] }}</td>
                <td class="px-5 py-5 italic text-slate-300">{{ row[2] }}</td>
                <td class="px-5 py-5">
                  <span class="rounded bg-blue px-2 py-1 text-xs font-bold uppercase text-navy">{{ row[3] }}</span>
                </td>
                <td class="px-5 py-5">{{ row[4] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <aside class="space-y-6">
      <div class="grid grid-cols-2 gap-4">
        <StatCard label="Aktiva jobb" value="22" :icon="CalendarCheck" />
        <StatCard label="Klarmarkerade" value="08" tone="orange" :icon="Wrench" />
      </div>
      <section class="panel p-5">
        <h2 class="text-2xl font-bold">Dagens schema</h2>
        <div class="mt-5 space-y-5">
          <div v-for="item in schedule" :key="item[0]" class="grid grid-cols-[64px_1fr] gap-4">
            <p class="font-mono text-blue-100">{{ item[0] }}</p>
            <div class="rounded border border-line bg-panel2 p-4">
              <p class="font-mono text-xl font-bold">{{ item[1] }}</p>
              <p class="mt-1 text-sm text-slate-300">{{ item[2] }}</p>
            </div>
          </div>
        </div>
      </section>
    </aside>
  </div>
</template>
