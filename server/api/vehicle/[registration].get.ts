import { vehicleRecords } from '~/data/mock'

export default defineEventHandler((event) => {
  const registration = String(getRouterParam(event, 'registration') || '').toUpperCase().replace(/\s/g, '')
  const vehicle = vehicleRecords.find((record) => record.registrationNumber === registration)

  if (!vehicle) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Fordonet hittades inte i testregistret'
    })
  }

  return vehicle
})
