import type { PaintPart, StaffMember, VehicleRecord } from '~/types/domain'

export const paintParts: PaintPart[] = [
  { id: 'frontBumper', name: 'Främre stötfångare', price: 2800, materialRate: 0.24 },
  { id: 'hood', name: 'Motorhuv', price: 3500, materialRate: 0.28 },
  { id: 'leftFrontDoor', name: 'Vänster framdörr', price: 2000, materialRate: 0.22 },
  { id: 'leftRearDoor', name: 'Vänster bakdörr', price: 2000, materialRate: 0.22 },
  { id: 'rightFrontDoor', name: 'Höger framdörr', price: 2000, materialRate: 0.22 },
  { id: 'rightRearDoor', name: 'Höger bakdörr', price: 2000, materialRate: 0.22 },
  { id: 'rearQuarter', name: 'Bakskärm', price: 2600, materialRate: 0.24 },
  { id: 'rearBumper', name: 'Bakre stötfångare', price: 2800, materialRate: 0.24 },
  { id: 'roof', name: 'Tak', price: 5000, materialRate: 0.3 },
  { id: 'tailgate', name: 'Baklucka', price: 3200, materialRate: 0.25 }
]

export const vehicleRecords: VehicleRecord[] = [
  {
    registrationNumber: 'ABC123',
    make: 'Mercedes-Benz',
    model: 'A 180 AMG Line',
    year: 2021,
    bodyTemplate: 'halvkombi',
    chassisNumber: 'W1K-177-98234',
    paintCode: '696 Night Black',
    lastVisit: '2026-04-18'
  },
  {
    registrationNumber: 'DEF456',
    make: 'Volvo',
    model: 'V60 B4',
    year: 2022,
    bodyTemplate: 'kombi',
    chassisNumber: 'YV1-ZW-45210',
    paintCode: '717 Onyx Black',
    lastVisit: '2026-03-02'
  },
  {
    registrationNumber: 'GHI789',
    make: 'Tesla',
    model: 'Model 3 Long Range',
    year: 2023,
    bodyTemplate: 'sedan',
    chassisNumber: 'LRW-3Y-77812',
    paintCode: 'PPSW Pearl White',
    lastVisit: '2026-02-22'
  }
]

export const staffMembers: StaffMember[] = [
  {
    name: 'Julian Chen',
    email: 'j.chen@precisionlack.se',
    role: 'Admin',
    specialization: 'Drift och planering',
    status: 'Online'
  },
  {
    name: 'Marco Rossi',
    email: 'm.rossi@precisionlack.se',
    role: 'Lackerare',
    specialization: 'Kulörmatchning och klarlack',
    status: 'I arbete'
  },
  {
    name: 'Sarah Jenkins',
    email: 's.jenkins@precisionlack.se',
    role: 'Personal',
    specialization: 'Kundmottagning',
    status: 'Offline'
  },
  {
    name: 'David Vance',
    email: 'd.vance@precisionlack.se',
    role: 'Lackerare',
    specialization: 'Stötfångare och plastreparation',
    status: 'Tillgänglig'
  }
]
