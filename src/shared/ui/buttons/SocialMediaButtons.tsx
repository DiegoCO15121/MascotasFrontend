import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Pressable, Text, View } from "react-native";

export default function SocialMediaButtons() {
  return (
    <View className="w-full flex flex-row justify-between gap-4">
      <View className="flex-1">
        <Pressable>
          {({ pressed }) => (
            <View
              className={`flex-row items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white ${
                pressed ? "opacity-70" : ""
              }`}
              style={pressed ? { transform: [{ scale: 0.95 }] } : {}}
            >
              <FontAwesome name="google" size={20} color="#000" />
              <Text className="text-black font-semibold">Google</Text>
            </View>
          )}
        </Pressable>
      </View>

      <View className="flex-1">
        <Pressable>
          {({ pressed }) => (
            <View
              className={`flex-row items-center justify-center gap-2 px-4 py-3 rounded-lg bg-black ${
                pressed ? "bg-blue-700" : ""
              }`}
              style={pressed ? { transform: [{ scale: 0.95 }] } : {}}
            >
              <FontAwesome name="facebook" size={20} color="#fff" />
              <Text className="text-white font-semibold">Feibu</Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}
