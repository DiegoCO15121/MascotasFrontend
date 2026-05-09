import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useLogOut } from '../../hooks'

export default function LogoutButton() {
    const {mutate} = useLogOut()
  return (
    <Pressable onPress={() => mutate()} >
        <Ionicons name="log-out" size={40} color="#80c8ed" />
    </Pressable>
  )
}