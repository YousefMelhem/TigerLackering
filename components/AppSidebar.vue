<script setup lang="ts">
import { CalendarDays, Gauge, Palette, Settings, Users } from 'lucide-vue-next'

const navItems = [
  { label: 'Översikt', to: '/', icon: Gauge },
  { label: 'Ny lackkalkyl', to: '/intag', icon: Palette },
  { label: 'Bokningskalender', to: '/kalender', icon: CalendarDays },
  { label: 'Personal', to: '/personal', icon: Users },
  { label: 'Prislista', to: '/prislista', icon: Settings }
]
</script>

<template>
  <aside class="fixed inset-y-0 left-0 z-30 hidden w-[280px] border-r border-line bg-panel lg:flex lg:flex-col">
    <div class="border-b border-line px-5 py-5">
      <NuxtLink to="/" class="block">
        <p class="text-2xl font-extrabold leading-none text-blue-100">Precision Lackcenter</p>
        <p class="mt-2 font-mono text-lg uppercase tracking-[0.16em] text-slate-300">Lackeringsportal</p>
      </NuxtLink>
    </div>

    <nav class="flex-1 space-y-2 px-3 py-8">
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="flex h-12 items-center gap-3 rounded px-4 text-lg text-slate-200 transition hover:bg-panel2"
        active-class="bg-blue text-navy hover:bg-blue"
      >
        <component :is="item.icon" :size="22" stroke-width="2.2" />
        <span>{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <NuxtLink to="/intag" class="mx-3 mb-5 flex h-12 items-center justify-center rounded bg-safety font-semibold text-navy">
      Nytt intag
    </NuxtLink>

    <div class="flex items-center gap-3 border-t border-line px-4 py-5">
      <div class="grid size-10 place-items-center rounded border border-line bg-navy font-bold text-blue-100">AR</div>
      <div class="min-w-0">
        <p class="truncate font-mono text-lg font-bold">Alex Rivera</p>
        <p class="text-sm uppercase tracking-[0.12em] text-slate-400">Verkstadschef</p>
      </div>
    </div>
  </aside>
</template>
