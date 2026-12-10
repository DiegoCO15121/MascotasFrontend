import { useRef, useState } from "react";
import { FlatList } from "react-native-gesture-handler";

export const useScrollTop = () => {
  const flatListRef = useRef<FlatList>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({
      offset: 0,
      animated: true,
    });
  };

  return { showScrollTop, setShowScrollTop, scrollToTop,flatListRef };
};