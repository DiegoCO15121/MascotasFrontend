import { View, Text } from 'react-native'
import React from 'react'
import { useRequestProgress } from '../store/request.store'

export default function StepOneRequestScreen() {
  const {setProgress} = useRequestProgress()

  
  return (
    <View>
      <Text>stepOneRequestScreen</Text>
    </View>
  )
}