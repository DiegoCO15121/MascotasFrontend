import React, { useEffect } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import CreatePostProvider from "@/presentation/posts/createPost/provider/CreatePostProvider";

export default function CreatePostStepsLayout() {
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const isIndex = segments[segments.length - 1] === "steps";
    if (isIndex) {
      router.replace("/posts/steps/stepOne");
    }
  }, [router, segments]);

  return (
    <CreatePostProvider>
      <Slot />
    </CreatePostProvider>
  );
}
