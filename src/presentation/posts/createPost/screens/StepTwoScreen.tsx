import { InputGroupRadios, InputForm, InputSelect } from "@/shared/ui/inputs/";
import { ArrowButton } from "@/shared/ui/buttons";
import { CreatePostFormValuesType } from "../form/createPost.types";
import {
  petSize,
  petSterilized,
  petVaccinated,
} from "../../shared/data/postData";
import { useRouter } from "expo-router";
import { useController, useFormContext } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import BreedSearchInput from "../../breed/components/BreedSearchInput";
import { useState } from "react";
import { useGetBreeds } from "../../breed/hooks/useGetBreeds";
import PopoverVaccines from "../components/PopoverVaccines";

export default function StepTwoScreen() {
  const { trigger, control, getValues } =
    useFormContext<CreatePostFormValuesType>();
  const {
    field: { onChange: onChangeSize, value: valueSize },
  } = useController({ control, name: "size" });
  const {
    field: { onChange: onChangeSterilized, value: sterilizedValue },
  } = useController({ control, name: "isSterilized" });
  const {
    field: { onChange: onChangeVaccinated, value: vaccinatedValue },
  } = useController({ control, name: "isVaccinated" });
  const router = useRouter();

  const handleBack = () => {
    router.replace("/posts/steps/stepOne");
  };

  const handleNext = async () => {
    const valid = await trigger([
      "size",
      "color",
      "isSterilized",
      "isVaccinated",
      "description",
      "breedId",
    ]);
    if (!valid) return;
    router.replace("/posts/steps/stepThree");
  };

  const [search, setSearch] = useState("");
  const specie = getValues("specie");

  const handleSearch = (q: string) => {
    setSearch(q.toLowerCase());
  };

  const { data, isLoading } = useGetBreeds({ search, specie });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView keyboardShouldPersistTaps="always">
        <View className="flex-1 gap-y-10  my-10">
          <Text className="text-center text-xl font-bold text-slate-700 dark:text-neutral-100 uppercase shrink">
            Datos Específicos de la Mascota
          </Text>

          <View className="gap-y-5">
            <InputSelect
              data={petSize}
              label="Tamaño de la mascota"
              value={valueSize}
              onChange={onChangeSize}
            />

            <BreedSearchInput
              control={control}
              name="breedId"
              data={data?.data ? data.data : []}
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

              <View className="absolute top-0 -translate-x-40 right-0">
                <PopoverVaccines specie={specie} />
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

          <View className="items-center flex-row  justify-center gap-x-20">
            <ArrowButton
              onPress={handleBack}
              right={false}
              size="size-20"
              iconSize={30}
            />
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
