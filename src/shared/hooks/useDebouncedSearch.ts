import { useRef, useState, useCallback } from "react";
import { Animated } from "react-native";

export function useDebouncedSearch(
  onSearch: (q: string) => void,
  delay: number,
) {
  const [isDebouncing, setIsDebouncing] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinAnim = useRef(new Animated.Value(0)).current;

  const start = () => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ).start();
  };

  const stop = () => {
    spinAnim.setValue(0);
  };

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const handleSearch = useCallback(
    (text: string) => {
      setIsDebouncing(true);
      start();

      if (debounceTimer.current) clearTimeout(debounceTimer.current);

      debounceTimer.current = setTimeout(() => {
        setIsDebouncing(false);
        stop();
        onSearch(text);
      }, delay);
    },
    [delay, onSearch],
  );

  return { handleSearch, isDebouncing, spin };
}
