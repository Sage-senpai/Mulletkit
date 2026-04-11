'use client'

import { type ReactNode } from 'react'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RainbowKitProvider, darkTheme, lightTheme } from '@rainbow-me/rainbowkit'
import { ThemeProvider, useTheme } from 'next-themes'
import { EarnProvider } from '@mulletkit/react'
import { wagmiConfig } from '@/lib/wagmi'
import '@rainbow-me/rainbowkit/styles.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 2 },
  },
})

const EARN_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_LIFI_API_KEY ?? '',
}

function RainbowKitWrapper({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme()
  return (
    <RainbowKitProvider
      theme={resolvedTheme === 'dark' ? darkTheme({ accentColor: '#8B5CF6' }) : lightTheme({ accentColor: '#8B5CF6' })}
    >
      {children}
    </RainbowKitProvider>
  )
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <EarnProvider config={EARN_CONFIG} queryClient={queryClient}>
            <RainbowKitWrapper>
              {children}
            </RainbowKitWrapper>
          </EarnProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </ThemeProvider>
  )
}
