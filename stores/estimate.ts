import { defineStore } from 'pinia'
import { paintParts, vehicleRecords } from '~/data/mock'
import type { PaintPartId, VehicleRecord } from '~/types/domain'

export const useEstimateStore = defineStore('estimate', {
  state: () => ({
    vatRate: 0.25,
    registrationNumber: '',
    vehicle: vehicleRecords[0] as VehicleRecord | null,
    selectedPartIds: [] as PaintPartId[],
    extraWork: 0,
    discount: 0
  }),
  getters: {
    parts: (state) => paintParts.filter((part) => state.selectedPartIds.includes(part.id)),
    laborSubtotal(): number {
      return this.parts.reduce((sum, part) => sum + part.price, 0)
    },
    materialSubtotal(): number {
      return this.parts.reduce((sum, part) => sum + Math.round(part.price * part.materialRate), 0)
    },
    subtotal(): number {
      return Math.max(this.laborSubtotal + this.materialSubtotal + this.extraWork - this.discount, 0)
    },
    vat(): number {
      return Math.round(this.subtotal * this.vatRate)
    },
    total(): number {
      return this.subtotal + this.vat
    }
  },
  actions: {
    togglePart(id: PaintPartId) {
      this.selectedPartIds = this.selectedPartIds.includes(id)
        ? this.selectedPartIds.filter((partId) => partId !== id)
        : [...this.selectedPartIds, id]
    },
    setVehicle(vehicle: VehicleRecord) {
      this.vehicle = vehicle
      this.registrationNumber = vehicle.registrationNumber
      this.selectedPartIds = []
    }
  }
})
