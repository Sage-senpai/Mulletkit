import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { createEarnClient, type EarnClient, type EarnClientConfig } from '@mulletkit/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

interface EarnContextValue {
  client: EarnClient
}

const EarnContext = createContext<EarnContextValue | null>(null)

const defaultQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 2,
    },
  },
})

interface EarnProviderProps {
  config: EarnClientConfig
  queryClient?: QueryClient
  children: ReactNode
}

export function EarnProvider({ config, queryClient, children }: EarnProviderProps) {
  const client = useMemo(() => createEarnClient(config), [config.apiKey, config.earnBaseUrl, config.composerBaseUrl])

  return (
    <QueryClientProvider client={queryClient ?? defaultQueryClient}>
      <EarnContext.Provider value={{ client }}>
        {children}
      </EarnContext.Provider>
    </QueryClientProvider>
  )
}

export function useEarnClient(): EarnClient {
  const context = useContext(EarnContext)
  if (!context) {
    throw new Error('useEarnClient must be used within an <EarnProvider>')
  }
  return context.client
}
