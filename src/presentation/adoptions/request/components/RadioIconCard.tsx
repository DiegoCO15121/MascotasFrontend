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
import { Radio, RadioGroup, RadioLabel } from "@/shared/ui/gluestack/radio";

import {
  FontAwesome6,
  Foundation,
  MaterialIcons,
} from "@expo/vector-icons";

type IconComponent =
  | typeof FontAwesome6
  | typeof Foundation
  | typeof MaterialIcons;

type IconName =
  | React.ComponentProps<typeof FontAwesome6>["name"]
  | React.ComponentProps<typeof Foundation>["name"]
  | React.ComponentProps<typeof MaterialIcons>["name"];

export type RadioIconCardProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  control: Control<T>;
  required?: string;

  items: {
    label: string;
    value: string;
    icon?: IconComponent;
    iconName?: IconName;
  }[];
};

export default function RadioIconCard<T extends FieldValues>({
  label,
  name,
  control,
  required,
  items,
}: RadioIconCardProps<T>) {
  const {
    fieldState: { error },
    field: { onChange, value },
  } = useController({ control, name, rules: { required } });

  return (
    <FormControl isInvalid={!!error}>
      <View className="gap-y-2">
        <FormControlLabel>
          <FormControlLabelText className="text-slate-500 dark:text-neutral-400 font-bold text-lg text-justify">
            {label}
          </FormControlLabelText>
        </FormControlLabel>

        <RadioGroup
          value={value as string}
          onChange={onChange}
          className="flex-row gap-x-3"
        >
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Radio
                value={item.value}
                key={item.value}
                className={`bg-white dark:bg-neutral-900 rounded-full flex-1 p-4 gap-y-2 justify-center flex-col
                ${value === item.value ? "bg-primary-color" : ""}`}
              >
                {Icon && item.iconName && (
                  <Icon
                    name={item.iconName as any}
                    size={25}
                    color={value === item.value ? "white" : "#80c8ed"}
                  />
                )}

                <RadioLabel
                  className={`text-slate-700 dark:text-neutral-100 font-bold text-md text-center
                  ${value === item.value ? "text-white" : ""}`}
                >
                  {item.label}
                </RadioLabel>
              </Radio>
            );
          })}
        </RadioGroup>

        <FormControlError>
          <FormControlErrorText>{error?.message}</FormControlErrorText>
        </FormControlError>
      </View>
    </FormControl>
  );
}