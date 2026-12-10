import { Pressable } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLogOut } from "../../hooks";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

export default function LogoutButton() {
  const { mutate, isPending } = useLogOut();
  useAutoLoader(isPending);
  
  return (
    <Pressable onPress={() => mutate()}>
      <Ionicons name="log-out" size={40} color="#80c8ed" />
    </Pressable>
  );
}
