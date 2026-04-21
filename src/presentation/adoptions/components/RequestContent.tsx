import { View } from 'react-native'
import React from 'react'
import AdoptionCard from './AdoptionCard'

export default function RequestContent() {
  return (
    <View className='gap-y-10'>
      <AdoptionCard isRequest />
      <AdoptionCard isRequest />
      <AdoptionCard isRequest />
    </View>
  )
}