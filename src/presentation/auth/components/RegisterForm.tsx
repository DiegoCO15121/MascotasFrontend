import { useImageField } from "@/shared/hooks/useImageField";
import InputForm from "@/shared/ui/inputs/InputForm";
import InputImage from "@/shared/ui/inputs/InputImage";
import React, { useState } from "react";
import { useController, useForm } from "react-hook-form";
import { View } from "react-native";

export default function RegisterForm() {
  const [isInvalid, setIsInvalid] = useState(false);
  const [isUser, setIsUser] = useState(true);
  const [image, setImage] = useState("");
  const {
    control,
    formState: { errors },
  } = useForm();
  const {
    field: { onChange },
  } = useController({ control, name: "" });
  const { handlePickImage } = useImageField(setImage);

  return (
    <View className="gap-y-3">
      <InputImage onPress={handlePickImage} value={image} />

      {/* <InputSelect /> */}

      {isUser ? (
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
            placeholder="Nombre de la empresa"
            label="Nombre"
            isInvalid={isInvalid}
          />

          <InputForm
            control={control}
            name="description"
            placeholder="Describe tu empresa..."
            label="Descripción"
            isInvalid={isInvalid}
            textArea
          />
        </>
      )}

      <InputForm
        control={control}
        name="email"
        placeholder="example@example.com"
        label="Email"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="phone"
        placeholder="123 123 1234"
        label="Telefóno"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="password"
        type="password"
        placeholder="Tu contraseña"
        label="Password"
        isInvalid={isInvalid}
      />
    </View>
  );
}
