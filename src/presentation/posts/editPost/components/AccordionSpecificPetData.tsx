import React, { useState } from "react";
import {
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionTitleText,
  AccordionContent,
  AccordionIcon,
} from "@/shared/ui/gluestack/accordion";
import { FontAwesome6 } from "@expo/vector-icons";
import { InputForm, InputGroupRadios, InputSelect } from "@/shared/ui/inputs";
import { useUpdatePostForm } from "../hooks/useUpdatePostForm";
import {
  petSize,
  petSterilized,
  petVaccinated,
} from "../../shared/data/postData";
import { View } from "react-native";
import BreedSearchInput from "../../breed/components/BreedSearchInput";
import PopoverVaccines from "../../createPost/components/PopoverVaccines";
import { useGetBreeds } from "../../breed/hooks/useGetBreeds";
import { BREED_SPECIE } from "@/domain/breed/enum";

export default function AccordionSpecificPetData() {
  const {
    onChangeSize,
    valueSize,
    onChangeSterilized,
    sterilizedValue,
    onChangeVaccinated,
    vaccinatedValue,
    control,
    data,
    getValues,
  } = useUpdatePostForm();

  const [search, setSearch] = useState("");
  const specie = getValues("specie");

  const handleSearch = (q: string) => {
    setSearch(q.toLowerCase());
  };

  const { data: breedsData, isLoading } = useGetBreeds({ search, specie });

  return (
    <AccordionItem
      value="a"
      className="bg-primary-color/20 p-3 pr-10 rounded-xl"
    >
      <AccordionHeader>
        <AccordionTrigger>
          {({ isExpanded }: { isExpanded: boolean }) => {
            return (
              <>
                <AccordionTitleText className="text-primary-color text-xl font-black text-center">
                  Datos Especificos de la Mascota
                </AccordionTitleText>

                <AccordionIcon
                  as={() => (
                    <FontAwesome6
                      name="heart-circle-check"
                      size={20}
                      color="#80c8ed"
                    />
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
            data={petSize}
            label="Tamaño de la mascota"
            value={valueSize}
            onChange={onChangeSize}
          />

          <BreedSearchInput
            control={control}
            name="breedId"
            data={breedsData?.data ? breedsData.data : []}
            onSearch={handleSearch}
            required="Selecciona una raza"
            isLoading={isLoading}
          />

          <InputForm
            label="Color de la mascota"
            control={control}
            placeholder="Marrón"
            required="El color de la mascota es requerido"
            name="color"
          />

          <InputGroupRadios
            data={petSterilized}
            label="¿La mascota esta esterilizada?"
            defaultValue={sterilizedValue}
            onChange={onChangeSterilized}
          />

          <View className="relative">
            <InputGroupRadios
              data={petVaccinated}
              label="¿La mascota esta vacunada?"
              defaultValue={vaccinatedValue}
              onChange={onChangeVaccinated}
            />

            <View className="absolute top-0 -translate-x-22 right-0">
              <PopoverVaccines
                specie={data?.petPost.pet.breed.specie as BREED_SPECIE}
              />
            </View>
          </View>

          <InputForm
            label="Description"
            control={control}
            placeholder="Mi mascota es..."
            name="description"
            textArea
          />
        </View>
      </AccordionContent>
    </AccordionItem>
  );
}
