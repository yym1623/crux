import type { ReactNode } from 'react'

import { queryClient } from '@/shared/lib/query-client'

// provider
import { QueryClientProvider } from '@tanstack/react-query'
import { GluestackUIProvider } from '@/shared/components/ui/gluestack-ui-provider'

export function AppProviders({
  children,
}: {
  children: ReactNode
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider mode="light">
        {children}
      </GluestackUIProvider>
    </QueryClientProvider>
  )
}
    