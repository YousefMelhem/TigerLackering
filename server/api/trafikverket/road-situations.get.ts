import { queryTrafikverket } from '~/server/services/trafikverket'

export default defineEventHandler(async () => {
  return await queryTrafikverket({
    objectType: 'Situation',
    schemaVersion: '1.5',
    limit: 10
  })
})
