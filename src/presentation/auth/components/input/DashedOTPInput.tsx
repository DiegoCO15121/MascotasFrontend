import { OTPInput, type SlotProps } from "input-otp-native";
import type { OTPInputRef } from "input-otp-native";
import { useRef } from "react";
import { View, Text } from "react-native";

import Animated, {
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  useSharedValue,
} from "react-native-reanimated";
import { useEffect } from "react";

type DashedOTPInputProps = {
  onChange: (value: string) => void;
  value: string;
  submit: (
    e?: React.BaseSyntheticEvent<object, any, any> | undefined,
  ) => Promise<void>;
};

export default function DashedOTPInput({
  onChange,
  value,
  submit,
}: DashedOTPInputProps) {
  const ref = useRef<OTPInputRef>(null);
  const onComplete = (_code: string) => {
    submit();
    ref.current?.clear();
  };

  return (
    <View>
      <OTPInput
        ref={ref}
        value={value}
        onChange={onChange}
        onComplete={onComplete}
        maxLength={6}
        render={({ slots }) => (
          <View className="flex-row items-center justify-center my-4">
            {slots.map((slot, idx) => (
              <Slot key={idx} {...slot} />
            ))}
          </View>
        )}
      />
    </View>
  );
}

function Slot({ char, isActive, hasFakeCaret }: SlotProps) {
  return (
    <View
      className="w-12 h-12 mx-2 items-center justify-center bg-gray-200 dark:bg-neutral-800 border-primary-color 
    border-b-2 rounded-lg shadow-md"
    >
      {char !== null && (
        <Text className="text-3xl font-medium text-slate-500 dark:text-neutral-400">{char}</Text>
      )}
      {hasFakeCaret && <FakeCaret />}
      <View
        className={`absolute bottom-0 w-full h-[px] bg-blue-200 ${
          isActive && "bg-gray-900 h-0.5"
        }`}
      />
    </View>
  );
}

function FakeCaret() {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 500 }),
        withTiming(1, { duration: 500 }),
      ),
      -1,
      true,
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const baseStyle = {
    width: 2,
    height: 24,
    backgroundColor: "#111827",
    borderRadius: 1,
  };

  return (
    <View className="absolute w-full h-full items-center justify-center">
      <Animated.View style={[baseStyle, animatedStyle]} />
    </View>
  );
}
