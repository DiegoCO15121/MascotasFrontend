import { Pressable } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type SendCommentButtonProps = {
    onPress?: () => void
    disabled: boolean
}

export default function SendCommentButton({onPress, disabled}: SendCommentButtonProps) {
  return (
    <Pressable onPress={onPress} disabled={!disabled} >
      <MaterialIcons name="send" size={26} color="#80c8ed" />
    </Pressable>
  );
}
