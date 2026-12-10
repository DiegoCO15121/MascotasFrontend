import { View, Text } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import RequestLayout from '@/presentation/adoptions/request/layout/RequestLayout'

export default function RootLayout() {
  return (
    <RequestLayout>
      <Slot/>
    </RequestLayout>
  )
}