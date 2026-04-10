import { PortfolioResponseSchema } from '../schemas/index.js'
import type { Position } from '../types.js'
import { request, type HttpClientConfig } from './http.js'

export function createPortfolioApi(config: HttpClientConfig) {
  return {
    async getPositions(userAddress: string): Promise<Position[]> {
      const response = await request(
        config,
        `/v1/earn/portfolio/${userAddress}/positions`,
        PortfolioResponseSchema,
      )
      return response.positions
    },
  }
}
