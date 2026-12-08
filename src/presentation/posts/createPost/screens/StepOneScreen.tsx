import { InputForm, InputSelect } from "@/shared/ui/inputs";
import { ArrowButton } from "@/shared/ui/buttons";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { petSex, petSpecie, postTypes } from "../../shared/data/postData";
import { useRouter } from "expo-router";
import { useController, useFormContext } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { POST_TYPE } from "@/domain/post/enums";
import InputDateTime from "@/shared/ui/inputs/InputDateTime";
import { validateYear } from "../../shared/form/post.rules";

export default function StepOneScreen() {
  const { trigger, control } = useFormContext<CreatePostFormValuesType>();
  const {
    field: { onChange: onChangePostType, value: postTypeValue },
  } = useController({ control, name: "postType" });
  const {
    field: { onChange: onChangeSex, value: sexValue },
  } = useController({ control, name: "sex" });
  const {
    field: { onChange: onChangeSpecie, value: specieValue },
  } = useController({ control, name: "specie" });

  const router = useRouter();

  const handleNext = async () => {
    const valid = await trigger([
      "petName",
      "yearOfBirth",
      "sex",
      "postType",
      "lastSeenDate",
      "lastSeenTime",
    ]);
    if (!valid) return;
    router.replace("/posts/steps/stepTwo");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, paddingVertical: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-y-10">
          <Text className="text-center text-3xl font-bold text-primary-color uppercase">
            Crear Publicación
          </Text>

          <Text className="text-center text-xl font-bold text-slate-700 dark:text-neutral-100 uppercase">
            Datos Generales de la Mascota
          </Text>

          <View className="gap-y-5">
            <InputSelect
              data={postTypes}
              onChange={onChangePostType}
              label="Tipo de publicación"
              value={postTypeValue}
            />

            <InputSelect
              label="Tipo de Mascota"
              onChange={onChangeSpecie}
              value={specieValue}
              data={petSpecie}
            />

            <InputForm
              label="Nombre de la Mascota"
              name="petName"
              control={control}
              placeholder="Nombre de Mascota..."
              required="El nombre es obligatorio"
            />

            <InputForm
              label="Año de Nacimiento"
              name="yearOfBirth"
              control={control}
              placeholder="Ej. 2020"
              required="La fecha de nacimiento es obligatoria"
              keyboardType="number-pad"
              validate={(v) => validateYear(v)}
            />

            <InputSelect
              data={petSex}
              label="Sexo"
              onChange={onChangeSex}
              value={sexValue}
            />

            {postTypeValue === POST_TYPE.LOST && (
              <>
                <InputDateTime
                  name="lastSeenDate"
                  label="Fecha de último visto"
                  placeholder="Selecciona una fecha"
                  control={control}
                  iconName="calendar"
                  format="YYYY-MM-DD"
                  mode="date"
                  required="La fecha es requerida"
                  maximumDate={new Date()}
                />

                <InputDateTime
                  name="lastSeenTime"
                  label="Hora de último visto"
                  placeholder="Selecciona una hora"
                  control={control}
                  iconName="clock-o"
                  format="HH:mm"
                  mode="time"
                  required="La hora es requerida"
                />
              </>
            )}
          </View>

          <View className="items-center">
            <ArrowButton
              onPress={handleNext}
              right
              size="size-20"
              iconSize={30}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
