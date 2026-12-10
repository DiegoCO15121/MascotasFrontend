import { View, Text } from "react-native";
import React from "react";
import EditPostScreen from "@/presentation/posts/editPost/screen/EditPostScreen";
import UpdatePostFormProvider from "@/presentation/posts/editPost/layout/UpdatePostFormProvider";

export default function EditPost() {
  return (
    <View style={{ flex: 1 }}>
      <UpdatePostFormProvider>
        <EditPostScreen />
      </UpdatePostFormProvider>
    </View>
  );
}
