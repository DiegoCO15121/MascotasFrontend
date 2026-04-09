import React from "react";
import { View, Modal } from "react-native";
import MainSpinner from "./MainSpinner";
import { useSpinnerStore } from "../store/spinner.store";


export default function SpinnerView() {
  const {isLoading} = useSpinnerStore()
  return (
    <Modal transparent visible={isLoading} animationType="fade">
      <View className="flex-1 justify-center items-center bg-slate-500/50">
        <MainSpinner size={1.5} />
      </View>
    </Modal>
  );
}
