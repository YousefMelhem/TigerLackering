<script setup lang="ts">
import { Car, Info, Palette, Search } from 'lucide-vue-next'
import type { VehicleRecord } from '~/types/domain'

const estimate = useEstimateStore()
const pending = ref(false)
const lookupError = ref('')

async function lookupVehicle() {
  lookupError.value = ''
  const registration = estimate.registrationNumber.trim()
  if (!registration) {
    lookupError.value = 'Ange registreringsnummer.'
    return
  }

  pending.value = true
  try {
    const vehicle = await $fetch<VehicleRecord>(`/api/vehicle/${registration}`)
    estimate.setVehicle(vehicle)
  } catch {
    lookupError.value = 'Fordonet hittades inte. Testa ABC123, DEF456 eller GHI789.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="space-y-6">
    <section class="panel p-5">
      <p class="mono-label">Fordonsuppslag</p>
      <div class="mt-4 grid gap-4 lg:grid-cols-[1fr_220px]">
        <label class="relative">
          <Car class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" :size="22" />
          <input
            v-model="estimate.registrationNumber"
            class="field h-16 pl-12 font-mono text-xl uppercase tracking-[0.12em]"
            placeholder="Ange registreringsnummer, t.ex. ABC123"
            @keyup.enter="lookupVehicle"
          />
        </label>
        <button class="btn-primary h-16" :disabled="pending" @click="lookupVehicle">
          <Search :size="22" />
          {{ pending ? 'Söker...' : 'Hämta bil' }}
        </button>
      </div>
      <p v-if="lookupError" class="mt-3 text-sm text-orange-300">{{ lookupError }}</p>
    </section>

    <section v-if="estimate.vehicle" class="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div class="space-y-6">
        <BodyVisualizer
          :selected-ids="estimate.selectedPartIds"
          :template="estimate.vehicle.bodyTemplate"
          @toggle="estimate.togglePart"
        />

        <div class="grid gap-4 md:grid-cols-3">
          <div class="panel p-5">
            <Info class="mb-4 text-blue-200" :size="22" />
            <p class="mono-label">Chassinummer</p>
            <p class="mt-3 font-mono text-xl">{{ estimate.vehicle.chassisNumber }}</p>
          </div>
          <div class="panel p-5">
            <Palette class="mb-4 text-blue-200" :size="22" />
            <p class="mono-label">OEM lackkod</p>
            <p class="mt-3 font-mono text-xl">{{ estimate.vehicle.paintCode }}</p>
          </div>
          <div class="panel p-5">
            <Car class="mb-4 text-blue-200" :size="22" />
            <p class="mono-label">Fordon</p>
            <p class="mt-3 text-xl font-semibold">{{ estimate.vehicle.make }} {{ estimate.vehicle.model }}</p>
            <p class="font-mono text-slate-300">{{ estimate.vehicle.year }}</p>
          </div>
        </div>
      </div>

      <EstimateSummary
        :selected-ids="estimate.selectedPartIds"
        :labor-subtotal="estimate.laborSubtotal"
        :material-subtotal="estimate.materialSubtotal"
        :vat="estimate.vat"
        :total="estimate.total"
      />
    </section>
  </div>
</template>
