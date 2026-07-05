export type Role = 'Admin' | 'Arbetsledare' | 'Lackerare' | 'Personal'

export type BodyTemplate = 'halvkombi' | 'sedan' | 'kombi' | 'suv' | 'transportbil'

export type PaintPartId =
  | 'frontBumper'
  | 'hood'
  | 'leftFrontDoor'
  | 'leftRearDoor'
  | 'rightFrontDoor'
  | 'rightRearDoor'
  | 'rearQuarter'
  | 'rearBumper'
  | 'roof'
  | 'tailgate'

export interface PaintPart {
  id: PaintPartId
  name: string
  price: number
  materialRate: number
}

export interface VehicleRecord {
  registrationNumber: string
  make: string
  model: string
  year: number
  bodyTemplate: BodyTemplate
  chassisNumber: string
  paintCode: string
  lastVisit: string
}

export interface StaffMember {
  name: string
  email: string
  role: Role
  specialization: string
  status: 'Online' | 'I arbete' | 'Tillgänglig' | 'Offline'
}
