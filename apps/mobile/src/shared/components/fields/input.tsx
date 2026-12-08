import { useController } from 'react-hook-form'

// components
import { Input as CustomInput, InputField } from '@/shared/components/ui/input'
import { View, Text } from 'react-native'

// types
import { type TextInputProps } from 'react-native'
import { type Control, type FieldValues, type FieldPathByValue } from 'react-hook-form'


type Props<T extends FieldValues> = Omit<
  TextInputProps,
  'value' | 'defaultValue' | 'onChangeText' | 'onBlur'
> & {
  control: Control<T>
  name: FieldPathByValue<T, string>
  label?: string
  description?: string
}


export function Input<T extends FieldValues>(props: Props<T>) {
  const { control, name } = props
  const { field, fieldState } = useController({ control, name })

  const errorMessage = fieldState.error?.message
  
  return (
    <View className="w-full">
      <CustomInput isInvalid={fieldState.invalid}>
        <InputField
          {...props}
          ref={field.ref}
          value={field.value ?? ''}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
        />
  
      </CustomInput>
      
      {errorMessage && ( 
        <Text className="mt-1.5 px-1 text-xs leading-4 text-destructive">
          {errorMessage}
        </Text>
      )}
    </View>
  )

}

