import { useRouter } from 'expo-router'

// components
import { View } from 'react-native'
import { RegisterForm } from '@/features/auth/components/register-form'

export default function RegisterScreen() {

  const router = useRouter()

  return (
    <View className="flex-1 items-center justify-center px-6">
      <RegisterForm
        onSuccess={() => {
          router.replace('/login')
        }}
        onExit={() => router.back()}
      />
    </View>
  )  
}