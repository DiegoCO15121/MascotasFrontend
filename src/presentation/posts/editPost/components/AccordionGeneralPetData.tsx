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
import { petSex, petSpecie, postTypes } from "../../shared/data/postData";
import { validateYear } from "../../shared/form/post.rules";
import InputDateTime from "@/shared/ui/inputs/InputDateTime";
import { View } from "react-native";

export default function AccordionGeneralPetData() {
  const {
    postTypeOnChange,
    postTypeValue,
    specieValue,
    specieOnChange,
    control,
    sexValue,
    sexOnchange,
  } = useUpdatePostForm();
  return (
    <AccordionItem value="b" className="bg-amber-500/20 p-3 pr-10 rounded-xl">
      <AccordionHeader className="flex-row">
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
          <InputSelect
            data={postTypes}
            onChange={postTypeOnChange}
            label="Tipo de publicación"
            value={postTypeValue}
          />

          <InputSelect
            label="Tipo de Mascota"
            onChange={specieOnChange}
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
            onChange={sexOnchange}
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
      </AccordionContent>
    </AccordionItem>
  );
}
