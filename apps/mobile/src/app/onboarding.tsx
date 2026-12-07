import { View, Text, Image, StyleSheet } from 'react-native'
import PagerView from 'react-native-pager-view';

// images
import logo from '@/assets/images/crux-header-logo-light.png'
import firstOnboarding from '@/assets/images/first-onboarding.png'
import secondOnboarding from '@/assets/images/second-onboarding.png'
import thredOnboarding from '@/assets/images/thred-onboarding.png'

const SLIDER = [
  {
    title: '클라이밍의 모든 순간',
    des: '새로운 암장을 발견하고 나만의 클라이밍을 즐겨보세요.',
    img: firstOnboarding,
  },
  {
    title: '함께 오르는 즐거움',
    des: '번개 모임을 통해 새로운 클라이밍 파트너를 만나보세요.',
    img: secondOnboarding,
  },
  {
    title: '기록으로 쌓아가는 성장',
    des: '나의 완등 기록과 랭킹으로 성장의 순간을 확인해 보세요.',
    img: thredOnboarding,
  },
]

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      {/* 상단 고정 로고 */}
      <View style={styles.header}>
        {/* <Image
          source={logo}
          style={styles.logo}
          resizeMode="contain"
        /> */}
      </View>

      {/* 온보딩 슬라이드 */}
      <PagerView style={styles.pager} initialPage={0}>
        {SLIDER.map(({ title, des, img }) => (
          <View key={title} style={styles.page} collapsable={false}>
            {/* <Image
              source={img}
              style={styles.image}
              resizeMode="contain"
            />
            <Text>{title}</Text>
            <Text>{des}</Text> */}
          </View>
        ))}
      </PagerView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 48,
    paddingBottom: 24,
  },
  logo: {
    width: 150,
    height: 150,
  },
  pager: {
    flex: 1,
  },
  page: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 200,
  },
})