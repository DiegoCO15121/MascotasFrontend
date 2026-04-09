import { TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import React from 'react';

export default function CustomTabBarButton() {
  return (
    <TouchableOpacity className='absolute -top-6 left-3 justify-center items-center' >
        <Ionicons name='add-circle' size={63} color='#80c8ed'/>
    </TouchableOpacity>
  )
}