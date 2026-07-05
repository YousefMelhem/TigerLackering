<script setup lang="ts">
import { Bell, Search, Settings, UserCircle } from 'lucide-vue-next'
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-line bg-navy/95 backdrop-blur">
    <div class="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="mr-2 text-lg font-extrabold text-blue-100 lg:hidden">Precision</NuxtLink>
      <label class="relative hidden max-w-[620px] flex-1 md:block">
        <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="21" />
        <input class="field h-11 pl-12" placeholder="Sök registrering, kund eller offert..." />
      </label>
      <div class="ml-auto flex items-center gap-3 text-blue-100">
        <button class="grid size-10 place-items-center rounded hover:bg-panel2" aria-label="Aviseringar">
          <Bell :size="22" />
        </button>
        <button class="grid size-10 place-items-center rounded hover:bg-panel2" aria-label="Inställningar">
          <Settings :size="22" />
        </button>
        <div class="h-8 w-px bg-line" />
        <div class="hidden text-right sm:block">
          <p class="font-mono text-lg font-bold">Precision Lackcenter</p>
          <p class="text-xs uppercase tracking-[0.12em] text-slate-400">Billackering</p>
        </div>
        <button class="grid size-10 place-items-center rounded border border-line bg-panel2" aria-label="Profil">
          <UserCircle :size="22" />
        </button>
      </div>
    </div>
  </header>
</template>
