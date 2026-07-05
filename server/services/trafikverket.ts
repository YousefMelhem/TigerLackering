interface TrafikverketQueryOptions {
  objectType: 'RoadCondition' | 'RoadConditionOverview' | 'Situation' | 'WeatherStation' | 'TrainMessage' | 'TrainStation' | 'TrainAnnouncement' | 'Icon'
  schemaVersion: string
  limit?: number
  fields?: string[]
}

function buildRequest(apiKey: string, options: TrafikverketQueryOptions) {
  const limit = options.limit ? ` limit="${options.limit}"` : ''
  const fields = options.fields?.length
    ? `<INCLUDE>${options.fields.map((field) => `<FIELD name="${field}" />`).join('')}</INCLUDE>`
    : ''

  return `
<REQUEST>
  <LOGIN authenticationkey="${apiKey}" />
  <QUERY objecttype="${options.objectType}" schemaversion="${options.schemaVersion}"${limit}>
    ${fields}
  </QUERY>
</REQUEST>`.trim()
}

export async function queryTrafikverket(options: TrafikverketQueryOptions) {
  const config = useRuntimeConfig()
  const apiKey = config.trafikverketApiKey

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'TRAFIKVERKET_API_KEY saknas i .env'
    })
  }

  return await $fetch(config.trafikverketApiBaseUrl, {
    method: 'POST',
    body: buildRequest(apiKey, options),
    headers: {
      'Content-Type': 'application/xml'
    }
  })
}
