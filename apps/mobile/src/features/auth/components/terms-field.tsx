import * as WebBrowser from 'expo-web-browser'

// components
import { View, Text, Pressable } from 'react-native'
import {
  Checkbox,
  CheckboxIndicator,
  CheckboxIcon,
  CheckboxLabel,
} from '@/shared/components/ui/checkbox'
import { CheckIcon } from '@/shared/components/ui/icon'


const TERMS = [
  { key: 'age', label: '만 14세 이상입니다', required: true },
  { key: 'service', label: '서비스 이용약관 동의', required: true, url: 'https://example.com/terms' },
  { key: 'privacy', label: '개인정보 수집 및 이용 동의', required: true, url: 'https://example.com/privacy' },
  { key: 'marketing', label: '마케팅 정보 수신 동의', required: false, url: 'https://example.com/marketing' },
] as const

export type Agreed = Record<TermKey, boolean>
type TermKey = (typeof TERMS)[number]['key']

type Props = {
  agreed: Agreed
  onChange: (next: Agreed) => void
}

export function TermsField({ agreed, onChange }: Props) {

  const allChecked = TERMS.every((t) => agreed[t.key])

  // 전체
  function toggleAll(checked: boolean) {
    onChange({ age: checked, service: checked, privacy: checked, marketing: checked })
  }

  // 개별
  function toggle(key: TermKey, checked: boolean) {
    onChange({ ...agreed, [key]: checked })
  }
  
  return (
    <View className="flex-1 gap-4">
      <Text className="text-xl font-bold">서비스 이용약관에{'\n'}동의해주세요.</Text>


        {/* 모두 동의 */}
        <Checkbox value="all" isChecked={allChecked} onChange={toggleAll}>
          <CheckboxIndicator>
            <CheckboxIcon as={CheckIcon} />
          </CheckboxIndicator>
          <CheckboxLabel>모두 동의 (선택 정보 포함)</CheckboxLabel>
        </Checkbox>

         {/* 개별 항목 */}
        <View className="gap-3 border-t border-gray-200 pt-4">
          {TERMS.map((term) => (
            <View key={term.key} className="flex-row items-center justify-between">
              <Checkbox
                value={term.key}
                isChecked={agreed[term.key]}
                onChange={(checked) => toggle(term.key, checked)}
              >
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel>
                  [{term.required ? '필수' : '선택'}] {term.label}
                </CheckboxLabel>
              </Checkbox>

              {'url' in term && (
                <Pressable onPress={() => WebBrowser.openBrowserAsync(term.url)}>
                  <Text className="underline">보기</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      </View>
  )
}