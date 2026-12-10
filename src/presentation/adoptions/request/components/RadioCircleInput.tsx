import { View } from "react-native";
import React from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from "@/shared/ui/gluestack/form-control";
import {
  Radio,
  RadioGroup,
  RadioIcon,
  RadioIndicator,
  RadioLabel,
} from "@/shared/ui/gluestack/radio";
import { REQUEST_HOUSING_TYPE } from "@/domain/adoption/enums";
import { labelsHousingType } from "../data/housingTypeItems";
import { FontAwesome } from "@expo/vector-icons";

export type RadioCircleInputProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  control: Control<T>;
  required?: string;
};

export default function RadioCircleInput<T extends FieldValues>({
  label,
  name,
  control,
  required,
}: RadioCircleInputProps<T>) {
  const {
    fieldState: { error },
    field: { onChange, value },
  } = useController({ control, name, rules: { required } });

  const items = Object.entries(REQUEST_HOUSING_TYPE).map(([key, value]) => ({
    label: labelsHousingType[key],
    value,
  }));

  return (
    <FormControl isInvalid={!!error}>
      <View className="gap-y-2">
        <FormControlLabel>
          <FormControlLabelText className="text-slate-500 dark:text-neutral-400 font-bold text-lg ">
            {label}
          </FormControlLabelText>
        </FormControlLabel>

        <RadioGroup value={value as string} onChange={onChange}>
          {items.map((item) => (
            <Radio
              value={item.value}
              key={item.value}
              className="bg-white dark:bg-neutral-900 rounded-full p-4 gap-x-5"
            >
              <RadioIndicator className="bg-white! border border-gray-400!">
                <RadioIcon
                  as={() => <FontAwesome name="circle" color={"#80c8ed"} />}
                />
              </RadioIndicator>

              <RadioLabel className="text-slate-700 dark:text-neutral-100 font-bold text-md">
                {item.label}
              </RadioLabel>
            </Radio>
          ))}
        </RadioGroup>

        <FormControlError>
          <FormControlErrorText>{error?.message}</FormControlErrorText>
        </FormControlError>
      </View>
    </FormControl>
  );
}
