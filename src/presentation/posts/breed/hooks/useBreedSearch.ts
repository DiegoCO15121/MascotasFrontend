import { useState, useRef, useCallback, useEffect } from "react";
import { Animated } from "react-native";
import {
  type FieldValues,
  type Path,
  type Control,
  useController,
} from "react-hook-form";
import { Breed } from "@/domain/breed/entities/Breed";

type UseBreedSearchProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  required?: string;
  debounceMs: number;
  onSearch: (query: string) => void;
};

export function useBreedSearch<T extends FieldValues>({
  control,
  name,
  required,
  debounceMs,
  onSearch,
}: UseBreedSearchProps<T>) {
  const {
    field: { value: selectedId, onChange: onChangeId },
    fieldState: { error },
  } = useController({ name, control, rules: { required } });

  const {
    field: { value: breedName, onChange: onChangeBreedName },
  } = useController({ name: "breedName" as Path<T>, control });

  const [inputText, setInputText] = useState(() => breedName || "");
  const [selectedName, setSelectedName] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDebouncing, setIsDebouncing] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinAnim = useRef(new Animated.Value(0)).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  const startSpin = useCallback(() => {
    loopRef.current = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    );
    loopRef.current.start();
  }, [spinAnim]);

  const stopSpin = useCallback(() => {
    loopRef.current?.stop();
    spinAnim.setValue(0);
  }, [spinAnim]);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const handleChangeText = useCallback(
    (text: string) => {
      setInputText(text);
      onChangeBreedName(text);
      onChangeId("");
      setSelectedName("");
      setIsDebouncing(true);
      startSpin();

      debounceTimer.current && clearTimeout(debounceTimer.current);

      debounceTimer.current = setTimeout(() => {
        setIsDebouncing(false);
        stopSpin();
        onSearch(text);
        setIsOpen(text.length > 0);
      }, debounceMs);
    },
    [debounceMs, onSearch, onChangeBreedName, onChangeId, startSpin, stopSpin],
  );

  const handleSelect = (breed: Breed) => {
    onChangeId(breed.id);
    onChangeBreedName(breed.name);
    setSelectedName(breed.name);
    setInputText(breed.name);
    setIsOpen(false);
    setIsFocused(false);
    onSearch("");
  };

  const handleClear = () => {
    onChangeBreedName("");
    onChangeId("");
    setSelectedName("");
    setInputText("");
    setIsOpen(false);
    onSearch("");
  };

  useEffect(() => {
    setInputText(breedName);
  }, [breedName]);

  useEffect(() => {
    if (selectedId && breedName) {
      setSelectedName(breedName);
    }
  }, [selectedId, breedName]);

  const handleFocus = () => {
    setIsFocused(true);
    if (inputText.length > 0 && !selectedName) setIsOpen(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setTimeout(() => setIsOpen(false), 150);
  };

  return {
    inputText,
    selectedId,
    selectedName,
    isOpen,
    isFocused,
    isDebouncing,
    spin,
    error,
    handleChangeText,
    handleSelect,
    handleClear,
    handleFocus,
    handleBlur,
  };
}
