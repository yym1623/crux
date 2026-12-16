import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  // 기본 설정
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      // refetchOnWindowFocus: true, // 백그라운드에서 돌아올때 -> 웹 탭 포커스 기준 리로드
    },
  },

  // 조회(useQuery) 실패 공통 처리
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (__DEV__) console.log('[QUERY ERROR]', query.queryKey, error.message)
    },
  }),

  // 변경(useMutation) 실패 공통 처리
  mutationCache: new MutationCache({
    onError: (error, variables, context, mutation) => {
      if (__DEV__) console.log('[MUTATION ERROR]', mutation.options.mutationKey, error.message)
    },
  }),
})