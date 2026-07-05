<script setup lang="ts">
import { AtSign, LockKeyhole, LogIn, ShieldCheck } from 'lucide-vue-next'

definePageMeta({
  layout: false
})
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-ink px-4">
    <div class="absolute inset-0 opacity-40 [background-image:linear-gradient(#1d2d49_1px,transparent_1px),linear-gradient(90deg,#1d2d49_1px,transparent_1px)] [background-size:28px_28px]"></div>
    <section class="panel relative w-full max-w-[440px] bg-panel/95 p-8 shadow-2xl">
      <div class="text-center">
        <ShieldCheck class="mx-auto text-blue-200" :size="42" />
        <h1 class="mt-4 text-3xl font-extrabold uppercase">Precision Lackcenter</h1>
        <p class="mono-label mt-2">Säker portalåtkomst</p>
      </div>

      <form class="mt-8 space-y-5">
        <label class="block">
          <span class="mono-label">Operatör ID / e-post</span>
          <span class="relative mt-2 block">
            <AtSign class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
            <input class="field pl-12" placeholder="namn@precisionlack.se" />
          </span>
        </label>
        <label class="block">
          <span class="mono-label">Säker åtkomstnyckel</span>
          <span class="relative mt-2 block">
            <LockKeyhole class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="20" />
            <input class="field pl-12" type="password" placeholder="••••••••••••" />
          </span>
        </label>
        <label class="flex items-center gap-3 text-slate-300">
          <input type="checkbox" class="size-4 accent-blue" />
          Kom ihåg denna station i 12 timmar
        </label>
        <NuxtLink to="/" class="btn-primary w-full">
          <LogIn :size="20" />
          Logga in
        </NuxtLink>
      </form>

      <div class="mt-8 border-t border-line pt-6 text-center font-mono text-sm uppercase tracking-[0.12em] text-slate-400">
        Krypterad session
      </div>
    </section>
  </main>
</template>
