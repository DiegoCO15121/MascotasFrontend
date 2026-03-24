import { useImageField } from "@/shared/hooks/useImageField";
import InputForm from "@/shared/ui/inputs/InputForm";
import InputImage from "@/shared/ui/inputs/InputImage";
import InputSelect from "@/shared/ui/inputs/InputSelect";
import React, { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { RegisterFormValuesType } from "../../forms/register/register.types";

const userTypes = [
  { label: "Usuario", value: "user" },
  { label: "Refugio", value: "shelter" },
];

export default function StepOne() {
  const [isInvalid, setIsInvalid] = useState(false);
  const [isUser, setIsUser] = useState("user");

  const {
    control,
    formState: { errors },
    setValue,
  } = useFormContext<RegisterFormValuesType>();

  const {
    field: { onChange: onChangeImage, value: image },
  } = useController({ control, name: "profileImageUrl" });

  const { handlePickImage } = useImageField(onChangeImage);

  return (
    <View className="gap-y-3 flex-1">
      <InputImage onPress={handlePickImage} value={image} />

      <InputSelect
        data={userTypes}
        label="Tipo de usuario"
        onChange={setIsUser}
        value={isUser}
      />

      {isUser === "user" ? (
        <>
          <InputForm
            control={control}
            name="firstName"
            placeholder="Tu nombre"
            label="Nombre"
            isInvalid={isInvalid}
          />

          <InputForm
            control={control}
            name="lastName"
            placeholder="Tus apellidos"
            label="Apellidos"
            isInvalid={isInvalid}
          />
        </>
      ) : (
        <>
          <InputForm
            control={control}
            name="name"
            placeholder="Nombre de refugio"
            label="Nombre de Refugio"
            isInvalid={isInvalid}
          />

          <InputForm
            control={control}
            name="description"
            placeholder="Describe tu refugio..."
            label="Descripción"
            isInvalid={isInvalid}
            textArea
          />
        </>
      )}

      <InputForm
        control={control}
        name="phone"
        placeholder="123 123 1234"
        label="Telefóno"
        isInvalid={isInvalid}
      />

      {/* <InputForm
        control={control}
        name="email"
        placeholder="example@example.com"
        label="Email"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="password"
        type="password"
        placeholder="Tu contraseña"
        label="Password"
        isInvalid={isInvalid}
      /> */}
    </View>
  );
}
