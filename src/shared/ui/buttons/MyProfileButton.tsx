import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";

type MyProfileButtonProps = {
  value: string | null;
};

export default function MyProfileButton({
  value,
}: MyProfileButtonProps) {
  const router = useRouter();

  return (
    <View
      className="size-15 bg-gray-300 dark:bg-neutral-700 rounded-full 
        outline-2 outline-primary-color outline-offset-1
        overflow-hidden"
     
    >
      <Pressable
        className="w-full h-full flex justify-center items-center"
        onPress={ () => router.navigate('/(protected)/(stack)/myProfile')}
      >
        {value ? (
          <Image
            source={{ uri: value }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <FontAwesome name="user" size={24} color="#62748e" />
        )}
      </Pressable>
    </View>
  );
}
