import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Text, View } from "react-native";

export default function SocialMediaButtons() {
  return (
    <View className="w-full flex flex-row justify-between gap-4">
      <View className="flex-1">
        <FontAwesome.Button
          name="google"
          backgroundColor="#fff"
          color="#000"
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ textAlign: "center", color: "#000" }}>Google</Text>
        </FontAwesome.Button>
      </View>

      <View className="flex-1">
        <FontAwesome.Button
          name="facebook"
          backgroundColor="#000"
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ textAlign: "center", color: "#fff" }}>Feibu</Text>
        </FontAwesome.Button>
      </View>
    </View>
  );
}
