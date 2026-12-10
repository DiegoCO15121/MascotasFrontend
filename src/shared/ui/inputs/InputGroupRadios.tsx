import { Text, View } from "react-native";
import React from "react";
import {
  Radio,
  RadioGroup,
  RadioIcon,
  RadioIndicator,
  RadioLabel,
} from "../gluestack/radio";
import { FontAwesome } from "@expo/vector-icons";

type InputRadioProps = {
  label: string;
  data: { label: string; value: string }[];
  onChange: (dta: string) => void;
  defaultValue: string;
};

export default function InputGroupRadios({
  label,
  data,
  onChange,
  defaultValue,
}: InputRadioProps) {
  return (
    <View className="gap-y-2">
      <Text className="text-slate-500 dark:text-neutral-400 font-bold">{label}</Text>

      <RadioGroup value={defaultValue} onChange={onChange}>
        <View className="flex-row gap-x-4">
          {data.map((d) => (
            <Radio value={d.value} key={d.value}>
              <RadioIndicator className="bg-slate-100!">
                <RadioIcon as={() => <FontAwesome name="circle" color={"#80c8ed"} />} />
              </RadioIndicator>
              <RadioLabel className="text-slate-500 dark:text-neutral-400">{d.label}</RadioLabel>
            </Radio>
          ))}
        </View>
      </RadioGroup>
    </View>
  );
}
