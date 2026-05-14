import React, { useEffect } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import CreatePostProvider from "@/presentation/posts/createPost/provider/CreatePostProvider";

export default function _layout() {
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const isIndex = segments[segments.length - 1] === "steps";
    if (isIndex) {
      router.replace("/(protected)/(stack)/posts/steps/stepOne");
    }
  }, []);

  return (
    <CreatePostProvider>
      <Slot />
    </CreatePostProvider>
  );
}