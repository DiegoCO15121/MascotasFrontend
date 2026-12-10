import { View, KeyboardTypeOptions } from "react-native";
import React from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import {
  DateTimePicker,
  DateTimePickerIcon,
  DateTimePickerInput,
  DateTimePickerTrigger,
} from "../gluestack/date-time-picker";
import { FontAwesome } from "@expo/vector-icons";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from "../gluestack/form-control";
import { DateTimePickerMode } from "@gluestack-ui/core/date-time-picker/creator";

export type InputDateTimeProps<T extends FieldValues> = {
  label: string;
  placeholder?: string;
  name: Path<T>;
  control: Control<T>;
  required?: string;
  mode?: DateTimePickerMode;
  format?: string;
  iconName: React.ComponentProps<typeof FontAwesome>["name"];
  maximumDate?: Date;
  //validate?: (value: string) => string | true;
};

export default function InputDateTime<T extends FieldValues>({
  label,
  control,
  name,
  required,
  placeholder,
  mode,
  format,
  iconName,
  maximumDate,
}: InputDateTimeProps<T>) {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name, control, rules: { required } });

  return (
    <FormControl isInvalid={!!error}>
      <View className="gap-y-1">
        <FormControlLabel>
          <FormControlLabelText className="text-slate-500 dark:text-neutral-400 font-bold">
            {label}
          </FormControlLabelText>
        </FormControlLabel>

        <DateTimePicker
          maximumDate={maximumDate}
          mode={mode}
          placeholder={placeholder}
          format={format}
          onChange={onChange}
          value={value}
          locale="es-MX"
        >
          <DateTimePickerTrigger className="border-slate-500">
            <DateTimePickerInput />
            <DateTimePickerIcon
              as={() => (
                <FontAwesome name={iconName} size={24} color="#62748e" />
              )}
            />
          </DateTimePickerTrigger>
        </DateTimePicker>

        <FormControlError>
          <FormControlErrorText>{error?.message}</FormControlErrorText>
        </FormControlError>
      </View>
    </FormControl>
  );
}
