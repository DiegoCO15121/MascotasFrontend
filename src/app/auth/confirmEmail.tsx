import { View } from 'react-native'
import React from 'react'
import ConfirmEmailScreen from '@/presentation/auth/screens/ConfirmEmailScreen'

export default function confirmEmail() {
  return (
    <View style={{flex: 1}}>
      <ConfirmEmailScreen />
    </View>
  )
}