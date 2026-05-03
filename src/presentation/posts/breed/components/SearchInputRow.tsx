import { Feather } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import { Animated, TouchableOpacity } from "react-native";
import { TextInput } from "react-native-gesture-handler";

type SearchInputRowProps = {
  inputText: string;
  placeholder: string;
  isFocused: boolean;
  isOpen: boolean;
  isDebouncing: boolean;
  spin: Animated.AnimatedInterpolation<string>;
  borderColor: string;
  onChangeText: (text: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onClear: () => void;
};

export function SearchInputRow({
  inputText,
  placeholder,
  isFocused,
  isOpen,
  isDebouncing,
  spin,
  borderColor,
  onChangeText,
  onFocus,
  onBlur,
  onClear,
}: SearchInputRowProps) {
  return (
    <View
      className={`flex-row items-center border rounded-lg px-3 py-1 ${borderColor}`}
      style={{ minHeight: 46 }}
    >
      <Feather
        name="search"
        size={18}
        color={isFocused ? "#3b82f6" : "#64748b"}
        style={{ marginRight: 8 }}
      />

      <TextInput
        value={inputText}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        onFocus={onFocus}
        onBlur={onBlur}
        className="flex-1 text-slate-800 text-base py-1"
        autoCapitalize="none"
        autoCorrect={false}
      />

      {isDebouncing ? (
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Feather name="loader" size={18} color="#94a3b8" />
        </Animated.View>
      ) : inputText.length > 0 ? (
        <Pressable
          onPress={onClear}
          hitSlop={20}
          style={{ padding: 10 }}
        >
          <Feather name="x" size={18} color="#94a3b8" />
        </Pressable>
      ) : (
        <Feather
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={18}
          color="#94a3b8"
        />
      )}
    </View>
  );
}
