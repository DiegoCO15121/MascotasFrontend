import Feather from "@expo/vector-icons/Feather";
import React, { useState } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  useController,
} from "react-hook-form";
import { View } from "react-native";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from "../gluestack/form-control";
import { Input, InputField, InputIcon, InputSlot } from "../gluestack/input";
import { Textarea, TextareaInput } from "../gluestack/textarea";
import { KeyboardTypeOptions } from "react-native";

export type InputFormProps<T extends FieldValues> = {
  label: string;
  placeholder?: string;
  name: Path<T>;
  control: Control<T>;
  type?: "text" | "password";
  required?: string;
  validate?: (value: string) => string | true;
  textArea?: boolean;
  keyboardType?: KeyboardTypeOptions
};

export default function InputForm<T extends FieldValues>({
  label,
  type,
  placeholder,
  control,
  name,
  required,
  validate,
  textArea = false,
  keyboardType
}: InputFormProps<T>) {
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name, control, rules: { required, validate } });

  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormControl isInvalid={!!error}>
      <View className="gap-y-1">
        <FormControlLabel>
          <FormControlLabelText className="text-slate-500 font-bold text-lg text-justify">
            {label}
          </FormControlLabelText>
        </FormControlLabel>

        {!textArea ? (
          <>
            <Input className="p-1 border-slate-500">
              <InputField
                type={
                  type === "password"
                    ? showPassword
                      ? "text"
                      : "password"
                    : type
                }
                placeholder={placeholder}
                value={value}
                onChangeText={onChange}
                keyboardType={keyboardType}
              />
              {type === "password" && (
                <InputSlot onPress={() => setShowPassword((prev) => !prev)}>
                  <InputIcon
                    as={() =>
                      showPassword ? (
                        <Feather
                          name="eye"
                          size={22}
                          color="black"
                          className="pr-4"
                        />
                      ) : (
                        <Feather
                          name="eye-off"
                          size={22}
                          color="black"
                          className="pr-4"
                        />
                      )
                    }
                  />
                </InputSlot>
              )}
            </Input>
          </>
        ) : (
          <>
            <Textarea className="border-slate-500">
              <TextareaInput
                placeholder={placeholder}
                onChangeText={onChange}
                value={value}
                className="text-slate-500"
              />
            </Textarea>
          </>
        )}

        <FormControlError>
          <FormControlErrorText>{error?.message}</FormControlErrorText>
        </FormControlError>
      </View>
    </FormControl>
  );
}
