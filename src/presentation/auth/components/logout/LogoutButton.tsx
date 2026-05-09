import { Pressable } from "react-native";
import React, { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLogOut } from "../../hooks";
import { useSpinnerStore } from "@/shared/loading/store/spinner.store";

export default function LogoutButton() {
  const { mutate, isPending } = useLogOut();
  const { setIsLoading } = useSpinnerStore();

  useEffect(() => setIsLoading(isPending), [isPending]);
  return (
    <Pressable onPress={() => mutate()}>
      <Ionicons name="log-out" size={40} color="#80c8ed" />
    </Pressable>
  );
}
