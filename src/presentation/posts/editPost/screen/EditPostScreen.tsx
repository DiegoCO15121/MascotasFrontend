import { ScrollView, Text, View } from "react-native";
import React from "react";
import CarouselComponent from "@/shared/ui/paralax/CarouselComponent";
import { Accordion } from "@/shared/ui/gluestack/accordion";
import AccordionGeneralPetData from "../components/AccordionGeneralPetData";
import { useUpdatePostForm } from "../hooks/useUpdatePostForm";
import { POST_TYPE } from "@/domain/post/enums";
import { formatDaysAgo } from "@/shared/lib/formatDaysAgo";
import AccordionSpecificPetData from "../components/AccordionSpecificPetData";
import AccordionSpecificPostData from "../components/AccordionSpecificPostData";
import AntDesign from "@expo/vector-icons/AntDesign";
import { StandarButton } from "@/shared/ui/buttons";

export default function EditPostScreen() {
  const { data, submit } = useUpdatePostForm();
  const isLostPost = data?.petPost.postType === POST_TYPE.LOST;

  return (
    <ScrollView keyboardShouldPersistTaps='always'>
      <View className="gap-y-10 mb-10 flex-1">
      <View className="items-center">
        <CarouselComponent
          images={data?.petPost.images ?? []}
          bottomData={
            isLostPost
              ? formatDaysAgo(data.petPost.lostPost?.lastSeenDate ?? "")
              : undefined
          }
        />
      </View>

      <View className="flex-row items-start gap-x-3 bg-white dark:bg-neutral-900 rounded-xl p-4 mx-4">
        <AntDesign name="info-circle" size={24} color="#59168b" />
        <View className="flex-1">
          <Text className="font-medium text-xl text-purple-900">
            Mantén tu post actualizado
          </Text>
          <Text className="text-md text-gray-500 dark:text-neutral-400 mt-0.5 leading-relaxed">
            {data?.petPost.postType === POST_TYPE.LOST
              ? "Cuanta más información proveas, más fácil será encontrar a tu mascota"
              : "Cuanta más información proveas, más fácil será adoptar a tu mascota"}
          </Text>
        </View>
      </View>

      <View className="gap-y-5">
        <Text className="text-xl text-slate-500 dark:text-neutral-400 font-bold">Secciones</Text>
        <Accordion
          type="single"
          isCollapsible={true}
          isDisabled={false}
          className="w-full gap-y-10"
        >
          <AccordionGeneralPetData />

          <AccordionSpecificPetData />

          <AccordionSpecificPostData />
        </Accordion>
      </View>

      <StandarButton text="Guardar Cambios" onPress={submit} />
    </View>
    </ScrollView>
  );
}
