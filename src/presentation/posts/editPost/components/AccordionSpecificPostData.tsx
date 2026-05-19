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
import { InputForm } from "@/shared/ui/inputs";
import { useUpdatePostForm } from "../hooks/useUpdatePostForm";
import { View } from "react-native";
import { UbicationButton } from "@/shared/ui/buttons";
import LocationModal from "@/shared/ui/modal/ui/LocationModal";
import { POST_TYPE } from "@/domain/post/enums";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import { useGetAddress } from "@/shared/hooks/useGetAddress";

export default function AccordionSpecificPostData() {
  const { locationValue, control, data } =
    useUpdatePostForm();

  const { setShowModal } = useModalStore();

  const { data: addressData, isLoading } = useGetAddress({
    lat: locationValue.latitude,
    lng: locationValue.longitude,
  });

  return (
    <AccordionItem value="c" className="bg-emerald-500/20 p-3 pr-10 rounded-xl">
      <AccordionHeader>
        <AccordionTrigger>
          {({ isExpanded }: { isExpanded: boolean }) => {
            return (
              <>
                <AccordionTitleText className="text-emerald-600 text-xl font-black text-center">
                  Datos Especificos del Post
                </AccordionTitleText>

                <AccordionIcon
                  as={() => (
                    <FontAwesome6
                      name="map-location-dot"
                      size={20}
                      color="#009966"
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
          <UbicationButton
            onPress={() => setShowModal(true)}
            currentLocation={addressData?.address}
            isLoading={isLoading || !addressData}
            label={
              data?.petPost.postType === POST_TYPE.LOST
                ? "Última Ubicación de la Mascota"
                : "Ubicación de adopción"
            }
          />

          {data?.petPost.postType === POST_TYPE.LOST && (
            <>
              <InputForm
                control={control}
                label="Recompensa (MXN)"
                name="reward"
                placeholder="5.50"
                keyboardType="decimal-pad"
              />

              <InputForm
                control={control}
                label="Detalles Adicionales"
                name="additionalInfo"
                placeholder="Puedes proporcionar más información para facilitar la búsqueda"
                textArea
              />
            </>
          )}
        </View>
      </AccordionContent>

      <LocationModal
        name={"location"}
        control={control}
        title="Confirma la ubicación de la mascota"
        isLostMap={data?.petPost.postType === POST_TYPE.LOST}
      />
    </AccordionItem>
  );
}
