import type { ReactNode } from 'react'
import { useColorScheme } from "react-native";
import { queryClient } from '@/shared/lib/query-client'

// provider
import { QueryClientProvider } from '@tanstack/react-query'
import { GluestackUIProvider } from '@/shared/components/ui/gluestack-ui-provider'

export function AppProviders({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  
  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider mode={colorScheme ?? 'light'}>
        {children}
      </GluestackUIProvider>
    </QueryClientProvider>
  )
}
    