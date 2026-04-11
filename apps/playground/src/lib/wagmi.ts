'use client'

import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { base, arbitrum, optimism, mainnet, polygon } from 'wagmi/chains'

export const wagmiConfig = getDefaultConfig({
  appName: 'mulletkit playground',
  projectId: 'mulletkit-demo',
  chains: [base, arbitrum, optimism, mainnet, polygon],
  ssr: true,
})
