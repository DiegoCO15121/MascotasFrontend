import { View, Text } from 'react-native'
import React from 'react'
import NotificationsScreen from '@/presentation/notifications/screen/NotificationsScreen'

export default function notifications() {
  return (
    <View style={{ flex: 1 }}>
      <NotificationsScreen />
    </View>
  )
}