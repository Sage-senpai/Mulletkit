import { createEarnApi } from './client/earn.js'
import { createPortfolioApi } from './client/portfolio.js'
import { createComposerApi } from './client/composer.js'
import type { EarnClientConfig, NormalizedVault, VaultsResponse, Chain, Protocol, Position, ComposerQuote, StatusResponse, FetchVaultsParams, QuoteParams } from './types.js'
import { formatAPY, formatTVL, formatTokenAmount, truncateAddress } from './utils/format.js'
import { parseTokenAmount, fromWei, toWei } from './utils/decimals.js'
import { sortVaults } from './utils/sort.js'

const DEFAULT_EARN_BASE_URL = 'https://earn.li.fi'
const DEFAULT_COMPOSER_BASE_URL = 'https://li.quest'

export function createEarnClient(config: EarnClientConfig) {
  const earnConfig = {
    baseUrl: config.earnBaseUrl ?? DEFAULT_EARN_BASE_URL,
    apiKey: config.apiKey,
  }

  const composerConfig = {
    baseUrl: config.composerBaseUrl ?? DEFAULT_COMPOSER_BASE_URL,
    apiKey: config.apiKey,
  }

  const earnApi = createEarnApi(earnConfig)
  const portfolioApi = createPortfolioApi(earnConfig)
  const composerApi = createComposerApi(composerConfig)

  return {
    fetchVaults: earnApi.fetchVaults,
    getVault: earnApi.getVault,
    getChains: earnApi.getChains,
    getProtocols: earnApi.getProtocols,
    getPositions: portfolioApi.getPositions,
    getQuote: composerApi.getQuote,
    getStatus: composerApi.getStatus,
    pollStatus: composerApi.pollStatus,
    utils: {
      formatAPY,
      formatTVL,
      formatTokenAmount,
      truncateAddress,
      parseTokenAmount,
      fromWei,
      toWei,
      sortVaults,
    },
  }
}

export type EarnClient = ReturnType<typeof createEarnClient>

// Re-export everything
export * from './schemas/index.js'
export * from './types.js'
export * from './errors.js'
export * from './utils/index.js'
