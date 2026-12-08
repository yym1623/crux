import { View } from 'react-native'
import { useForm, FormProvider } from 'react-hook-form'

import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'


// types
import { type ReactNode } from 'react'
import { type FieldValues, type SubmitHandler, type UseFormProps, type UseFormReturn } from 'react-hook-form'

type Props<T extends FieldValues> = {
  schema: z.ZodType<T, T>
  options?: Omit<UseFormProps<T>, 'resolver'>
  onSubmit: SubmitHandler<T>
  children: (
    methods: UseFormReturn<T>,
    submit: ReturnType<UseFormReturn<T>['handleSubmit']>,
  ) => ReactNode
  className?: string
}


export function Form<T extends FieldValues>(props: Props<T>) {
  const { schema, options, onSubmit, children, className } = props
  
  const form = useForm<T>({ mode: 'onSubmit', ...options, resolver: zodResolver(schema)})
  const submit = form.handleSubmit(onSubmit)

  return (
    <FormProvider {...form}>
      <View className={className}>
        {children(form, submit)}
      </View>
    </FormProvider>
  )
}