import { View, Text } from 'react-native'
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function NoProfilePicture() {
  return (
    <View className="bg-gray-200 dark:bg-neutral-800 size-20 rounded-full overflow-hidden justify-end items-center" >
      <FontAwesome name="user" size={60} color="#99a1af" />
    </View>
  )
}