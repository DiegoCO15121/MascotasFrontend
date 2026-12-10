import React from "react";
import {
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionTitleText,
  AccordionContent,
  AccordionIcon,
} from "@/shared/ui/gluestack/accordion";
import { FontAwesome6 } from "@expo/vector-icons";
import { InputForm, InputSelect } from "@/shared/ui/inputs";
import { POST_TYPE } from "@/domain/post/enums";
import { useUpdatePostForm } from "../hooks/useUpdatePostForm";
import { petSex, petSpecie } from "../../shared/data/postData";
import { validateYear } from "../../shared/form/post.rules";
import InputDateTime from "@/shared/ui/inputs/InputDateTime";
import { Text, View } from "react-native";
import { translatePostType } from "@/shared/lib/translatePostType";

export default function AccordionGeneralPetData() {
  const { specie, control, sex, data } = useUpdatePostForm();
  return (
    <AccordionItem
      value="b"
      className="bg-amber-500/20 p-3 pr-10 rounded-xl w-full"
    >
      <AccordionHeader>
        <AccordionTrigger>
          {({ isExpanded }: { isExpanded: boolean }) => {
            return (
              <>
                <AccordionTitleText className="text-amber-600 text-xl font-black text-center">
                  Datos Generales de la Mascota
                </AccordionTitleText>

                <AccordionIcon
                  as={() => (
                    <FontAwesome6 name="paw" size={20} color="#e17100" />
                  )}
                />
              </>
            );
          }}
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent className="p-3 gap-y-7">
        <View className="gap-y-3">
          {/*   <InputSelect
            data={postTypes}
            onChange={postType.onChange}
            label="Tipo de publicación"
            value={postType.value}
          /> */}

          <View className="gap-x-1">
            <Text className="text-slate-700 dark:text-neutral-100 font-bold text-md">
              Tipo de post:
            </Text>
            <Text
              className={`font-bold text-md ${
                data?.petPost.postType === POST_TYPE.ADOPTION
                  ? "text-primary-color"
                  : "text-red-600"
              }`}
            >
              {translatePostType(data?.petPost.postType!)}
            </Text>
          </View>

          <InputSelect
            label="Tipo de Mascota"
            onChange={specie.onChange}
            value={specie.value}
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
            onChange={sex.onChange}
            value={sex.value}
          />

          {data?.petPost.postType === POST_TYPE.LOST && (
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
      </AccordionContent>
    </AccordionItem>
  );
}
