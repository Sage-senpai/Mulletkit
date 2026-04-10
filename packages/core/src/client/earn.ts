import { VaultsResponseSchema, NormalizedVaultSchema, ChainsResponseSchema } from '../schemas/index.js'
import type { NormalizedVault, VaultsResponse, Chain, Protocol, FetchVaultsParams } from '../types.js'
import { ProtocolSchema } from '../schemas/vault.js'
import { request, type HttpClientConfig } from './http.js'
import { z } from 'zod'

const ProtocolsResponseSchema = z.array(ProtocolSchema)

export function createEarnApi(config: HttpClientConfig) {
  return {
    async fetchVaults(params?: FetchVaultsParams): Promise<VaultsResponse> {
      return request(config, '/v1/earn/vaults', VaultsResponseSchema, {
        chainId: params?.chainId,
        asset: params?.asset,
        protocol: params?.protocol,
        minTvlUsd: params?.minTvlUsd,
        sortBy: params?.sortBy,
        limit: params?.limit,
        cursor: params?.cursor,
      })
    },

    async getVault(chainId: number, address: string): Promise<NormalizedVault> {
      return request(config, `/v1/earn/vaults/${chainId}/${address}`, NormalizedVaultSchema)
    },

    async getChains(): Promise<Chain[]> {
      return request(config, '/v1/earn/chains', ChainsResponseSchema)
    },

    async getProtocols(): Promise<Protocol[]> {
      return request(config, '/v1/earn/protocols', ProtocolsResponseSchema)
    },
  }
}
