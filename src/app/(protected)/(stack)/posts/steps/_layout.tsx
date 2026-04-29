import React from "react";
import { Slot } from "expo-router";
import CreatePostProvider from "@/presentation/posts/createPost/provider/CreatePostProvider";

export default function _layout() {
  return (
    <CreatePostProvider>
      <Slot />
    </CreatePostProvider>
  );
}
