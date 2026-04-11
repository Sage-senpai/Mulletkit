'use client'

import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { base, arbitrum, optimism, mainnet, polygon } from 'wagmi/chains'

export const wagmiConfig = getDefaultConfig({
  appName: 'mulletkit playground',
  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID || '04db0d59a3600e32c4f02e5290020041',
  chains: [base, arbitrum, optimism, mainnet, polygon],
  ssr: true,
})
