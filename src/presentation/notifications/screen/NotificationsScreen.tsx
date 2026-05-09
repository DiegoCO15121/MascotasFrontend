import NotificationCard from '../components/NotificationCard'
import { View, Text } from 'react-native'
import Prueba from '../components/Prueba'

export default function NotificationsScreen() {
  return (
    <View className='flex-1 gap-y-10 h-full'>
      <Text className='text-2xl font-bold text-slate-500'>Actualizaciones para ti</Text>

      <View className='gap-y-8'>
            <NotificationCard />
            <NotificationCard />
            <NotificationCard />
      </View>

      <Prueba/>
    </View>
  )
}