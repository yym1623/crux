import { useRouter } from 'expo-router'

// components
import { View } from 'react-native'
import { LoginForm } from '@/features/auth/components/login-form'


export default function LoginScreen() {
  const router = useRouter()

  return (
    <View className="flex-1 items-center justify-center px-6">
      <LoginForm
        onSuccess={async () => {
          router.replace('/(tabs)')
        }}
      />
    </View>
  )  
}