import { useRouter } from 'expo-router'
import { View, Text, Platform } from 'react-native'

// components
import { Button, ButtonText } from '@/shared/components/ui/button'
// hooks
import { useLogout } from '@/features/auth/hooks/use-logout'
// stroes
import { useAuthStore } from '@/shared/stores/useAuthStore'
// utils
import { logError } from '@/shared/utils/log-error'


export default function ProfileScreen() {
  const router = useRouter()
  
  const { mutateAsync, isPending } = useLogout()
  const signOut = useAuthStore((state) => state.signOut)

  async function logout() {
    try {
      await mutateAsync({ device: Platform.OS as 'ios' | 'android' })
      await signOut();
      
      router.replace('/(auth)/login')
    } catch(e) {
      logError('LOGOUT', e)
    }
  }


  return (
    <View className="flex-1 bg-white">
      <Text>ProfileScreen</Text>

      {/* test */}
      <Button onPress={logout} disabled={isPending}>
        <ButtonText>logout</ButtonText>
      </Button>
    </View>
  )
}