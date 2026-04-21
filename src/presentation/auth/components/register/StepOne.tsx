import { useImageField } from "@/shared/hooks/useImageField";
import InputForm from "@/shared/ui/inputs/InputForm";
import InputImage from "@/shared/ui/inputs/InputImage";
import InputSelect from "@/shared/ui/inputs/InputSelect";
import React from "react";
import { useController, useFormContext } from "react-hook-form";
import { View } from "react-native";
import { RegisterFormValuesType } from "../../forms/register/register.types";

const userTypes = [
  { label: "Persona", value: "person" },
  { label: "Refugio", value: "shelter" },
];

export default function StepOne() {
  const {
    control,
    formState: { errors },
  } = useFormContext<RegisterFormValuesType>();

  const {
    field: { onChange: onChangeUser, value: user },
  } = useController({ control, name: "userType" });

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
        onChange={onChangeUser}
        value={user}
      />

      {user === "person" ? (
        <>
          <InputForm
            control={control}
            name="firstName"
            placeholder="Tu nombre"
            label="Nombre"
            required="El nombre es requerido"
          />

          <InputForm
            control={control}
            name="lastName"
            placeholder="Tus apellidos"
            label="Apellidos"
            required="Los apellidos son requeridos"
          />
        </>
      ) : (
        <>
          <InputForm
            control={control}
            name="name"
            placeholder="Nombre de refugio"
            label="Nombre de Refugio"
            required="El nombre del refugio es requerido"
          />

          <InputForm
            control={control}
            name="description"
            placeholder="Describe tu refugio..."
            label="Descripción"
            required="La descripción es requerida"
            textArea
          />
        </>
      )}

      <InputForm
        control={control}
        name="phone"
        placeholder="123 123 1234"
        label="Telefóno"
        required="El número de teléfono es requerido"
        keyboardType='phone-pad'
      />
    </View>
  );
}
