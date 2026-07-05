<script setup lang="ts">
import { Clock3, ShieldCheck, UserPlus, Users } from 'lucide-vue-next'
import { staffMembers } from '~/data/mock'
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
      <div>
        <h1 class="text-4xl font-extrabold">Personalhantering</h1>
        <p class="mt-2 text-xl text-slate-300">Hantera lackerare, roller och systemåtkomst.</p>
      </div>
      <button class="btn-primary"><UserPlus :size="20" /> Lägg till personal</button>
    </section>

    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total personal" value="24" helper="st" :icon="Users" />
      <StatCard label="Lackerare" value="16" helper="aktiva" tone="orange" :icon="Users" />
      <StatCard label="Aktiva pass" value="09" helper="nu" :icon="Clock3" />
      <StatCard label="Systemadmin" value="03" helper="full åtkomst" :icon="ShieldCheck" />
    </section>

    <section class="panel overflow-hidden">
      <div class="grid min-w-[900px] grid-cols-[2fr_1.2fr_1.5fr_1fr_110px] gap-4 border-b border-line bg-panel2 px-5 py-5 font-mono uppercase tracking-[0.12em] text-blue-100">
        <span>Personal</span>
        <span>Roll</span>
        <span>Specialisering</span>
        <span>Status</span>
        <span>Åtgärd</span>
      </div>
      <div class="overflow-x-auto">
        <div
          v-for="member in staffMembers"
          :key="member.email"
          class="grid min-w-[900px] grid-cols-[2fr_1.2fr_1.5fr_1fr_110px] items-center gap-4 border-b border-line px-5 py-5 last:border-b-0"
        >
          <div class="flex items-center gap-4">
            <div class="grid size-10 place-items-center rounded bg-blue/20 font-bold text-blue-100">{{ member.name.slice(0, 1) }}</div>
            <div>
              <p class="font-bold">{{ member.name }}</p>
              <p class="font-mono text-slate-300">{{ member.email }}</p>
            </div>
          </div>
          <span class="w-fit rounded border border-blue-200 px-3 py-1 font-mono uppercase tracking-[0.12em] text-blue-100">
            {{ member.role }}
          </span>
          <span>{{ member.specialization }}</span>
          <span class="font-mono" :class="member.status === 'I arbete' ? 'text-orange-300' : 'text-blue-100'">
            {{ member.status }}
          </span>
          <button class="btn-ghost">Ändra</button>
        </div>
      </div>
    </section>

    <section class="grid gap-5 xl:grid-cols-2">
      <div class="panel p-6">
        <p class="text-xl font-bold">Behörigheter</p>
        <p class="mt-2 text-slate-300">Konfigurera åtkomst för lackerare, arbetsledare och administratörer.</p>
        <button class="mt-5 font-mono text-blue-200">Konfigurera policy -></button>
      </div>
      <div class="panel p-6">
        <p class="text-xl font-bold">Audit logg</p>
        <p class="mt-2 text-slate-300">Granska rolländringar, nya konton och administrativa åtgärder.</p>
        <button class="mt-5 font-mono text-orange-300">Visa logg -></button>
      </div>
    </section>
  </div>
</template>
