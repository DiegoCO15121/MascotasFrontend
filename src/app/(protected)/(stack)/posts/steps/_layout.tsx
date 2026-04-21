import React from "react";
import { Slot } from "expo-router";
import CreatePostProvider from "@/presentation/createPost/provider/CreatePostProvider";

export default function _layout() {
  return (
    <CreatePostProvider>
      <Slot />
    </CreatePostProvider>
  );
}
