import { useState } from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import PagerView from 'react-native-pager-view';
import { useRouter } from 'expo-router'

// components
import { Button, ButtonText } from '@/shared/components/ui/button';
import { Image } from '@/shared/components/ui/image';

// stores
import { useOnboardingStore } from '@/shared/stores/useOnboardingStore'

// images
import logo from '@/assets/images/crux-header-logo-light.png'
import firstOnboarding from '@/assets/images/first-onboarding.png'
import secondOnboarding from '@/assets/images/second-onboarding.png'
import thredOnboarding from '@/assets/images/thred-onboarding.png'


const SLIDER = [
  {
    title: '클라이밍의 모든 순간',
    des: '새로운 암장을 발견하고\n 나만의 클라이밍을 즐겨보세요.',
    img: firstOnboarding,
  },
  {
    title: '함께 오르는 즐거움',
    des: '번개 모임을 통해 새로운\n 클라이밍 파트너를 만나보세요.',
    img: secondOnboarding,
  },
  {
    title: '기록으로 쌓아가는 성장',
    des: '나의 완등 기록과 랭킹으로\n 성장의 순간을 확인해 보세요.',
    img: thredOnboarding,
  },
]

export default function OnboardingScreen() {
  const router = useRouter()
  
  const [page, setPage] = useState(0)

  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding)


  // 로그인 이동
  async function handleGoToLogin() {
    await completeOnboarding()

    router.replace('/sign-in')
  }
  
  
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <View className="flex-1 bg-background px-6">
        {/* 상단 고정 로고 */}
        <View className="items-center mt-30">
          <Image
            source={logo}
            className="w-50 h-24"
            resizeMode="contain"
          />
        </View>

        {/* 온보딩 슬라이드 */}
        <PagerView
          style={{ flex: 3 }}
          initialPage={0}
          onPageSelected={(e) => setPage(e.nativeEvent.position)}
        >
          {SLIDER.map(({ title, des, img }) => (
            <View
              key={title}
              className="w-full h-full items-center justify-end"
              collapsable={false}
            >
              <Image
                source={img}
                className="w-full h-68"
                resizeMode="contain"
              />

              <View className="items-center gap-4 px-2">
                <Text className="text-3xl font-bold text-center text-foreground">{title}</Text>
                <Text className="text-xl leading-6 text-center text-muted-foreground">{des}</Text>
              </View>
            </View>
          ))}
        </PagerView>

        {/* custom Indicator */}
        <View className="flex-1 flex-row items-center justify-center gap-2">
          {SLIDER.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                page === index
                  ? 'w-6 bg-primary'
                  : 'w-2 bg-border'
              }`}
            />
          ))}
        </View>

        {/* 하단 버튼 */}     
        <Button onPress={handleGoToLogin} className="h-14 w-full rounded-2xl bg-primary mb-2">
          <ButtonText className="text-lg font-semibold text-primary-foreground">
            로그인
          </ButtonText>
        </Button>
      </View>
    </SafeAreaView>
  )
}