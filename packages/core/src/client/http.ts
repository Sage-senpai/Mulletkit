import { z } from 'zod'
import { MulletkitError } from '../errors.js'

export interface HttpClientConfig {
  baseUrl: string
  apiKey: string
}

export async function request<T>(
  config: HttpClientConfig,
  path: string,
  schema: z.ZodType<T>,
  params?: Record<string, string | number | undefined>,
): Promise<T> {
  const url = new URL(path, config.baseUrl)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value))
      }
    }
  }

  let response: Response
  try {
    response = await fetch(url.toString(), {
      headers: {
        'x-lifi-api-key': config.apiKey,
        'Accept': 'application/json',
      },
    })
  } catch (err) {
    throw new MulletkitError(
      'API_ERROR',
      `Network error: ${err instanceof Error ? err.message : 'unknown'}`,
    )
  }

  if (response.status === 429) {
    throw new MulletkitError('RATE_LIMITED', 'Rate limit exceeded. Try again later.', 429)
  }

  if (!response.ok) {
    let body: string
    try {
      body = await response.text()
    } catch {
      body = 'Unable to read response body'
    }
    throw new MulletkitError('API_ERROR', `HTTP ${response.status}: ${body}`, response.status)
  }

  let json: unknown
  try {
    json = await response.json()
  } catch {
    throw new MulletkitError('API_ERROR', 'Invalid JSON response')
  }

  const result = schema.safeParse(json)
  if (!result.success) {
    throw new MulletkitError(
      'VALIDATION_ERROR',
      `Response validation failed: ${result.error.message}`,
    )
  }

  return result.data
}
