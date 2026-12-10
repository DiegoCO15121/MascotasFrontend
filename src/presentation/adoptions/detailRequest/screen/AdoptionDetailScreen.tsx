import { View, Text, Image, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import CarouselComponent from "@/shared/ui/paralax/CarouselComponent";
import PetHealtComponent from "../components/PetHealtComponent";
import UserInformationCard from "../components/UserInformationCard";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { useGetAdoptionRequestDetail } from "../hooks/useGetAdoptionRequestDetail";
import HousingCard from "../components/HousingCard";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { Redirect } from "expo-router";
import LifestyleCard from "../components/LifestyleCard";
import CareCard from "../components/CareCard";
import StatusButton from "../components/StatusButton";
import { REQUEST_STATUS } from "@/domain/adoption/enums";
import * as SecureStore from "expo-secure-store";
import { translateAdoptionStatus } from "@/shared/lib/translateAdoptionStatus";
import { formatBreedSpecie } from "@/shared/lib/formatBreedSpecie";
import { BREED_SPECIE } from "@/domain/breed/enum";
import { translatePetGender } from "@/shared/lib/translatePetGender";
import { getAdoptionUserData } from "../data/getAdoptionUserData";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { StandarButton } from "@/shared/ui/buttons";
import { useUpdateAdoptionRequest } from "../hooks/useUpdateAdoptionRequest";
import NoProfilePicture from "@/shared/ui/icons/NoProfilePicture";

export default function AdoptionDetailScreen() {
  const { requestId } = useLocalSearchParams();

  const { data, isLoading, isError } = useGetAdoptionRequestDetail(
    requestId as string,
  );

  useAutoLoader(isLoading);

  const userId = SecureStore.getItem("userId");

  const isMyRequest = data?.requesterUser.id === userId;

  const requester = data ? getAdoptionUserData(data, false) : null;

  const owner = data ? getAdoptionUserData(data, true) : null;

  const coordinates = isMyRequest ? owner?.location : requester?.location;

  const { data: addressData } = useGetAddress({
    lat: coordinates?.latitude ?? 0,
    lng: coordinates?.longitude ?? 0,
  });

  const { mutate } = useUpdateAdoptionRequest();

  const [currentStatus, setCurrentStatus] = useState<REQUEST_STATUS>(REQUEST_STATUS.PENDING);

  useEffect(() => {
    if (data?.status) {
      setCurrentStatus(data.status);
    }
  }, [data?.status]);

  if (isLoading || !data || !requester || !owner) {
    return null;
  }

  if (isError) {
    return <Redirect href="/adoption" />;
  }

  const profileImg = isMyRequest
    ? owner?.profileImageUrl
    : requester?.profileImageUrl;

  if (data)
    return (
      <ScrollView>
        <View className="gap-y-15 flex-1 mb-10">
        <View className="gap-y-5 bg-white dark:bg-neutral-900 px-5 py-7 rounded-xl">
          <View className="flex-row justify-between items-center">
            <Text className="text-slate-500 dark:text-neutral-400 font-semibold">
              {data.createdAt.toLocaleDateString()}
            </Text>

            <View className="flex-row gap-x-2 rounded-full p-2 bg-slate-200 dark:bg-neutral-800">
              <Text className="font-bold text-slate-700 dark:text-neutral-100">Estado:</Text>
              <Text className="text-cyan-700 font-bold">
                {translateAdoptionStatus(data.status)}
              </Text>
            </View>
          </View>

          <View className="gap-y-8">
            <View className="items-center">
              <CarouselComponent images={data.petPost.images ?? []} />
            </View>

            <View className="gap-y-7">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-2xl text-slate-700 dark:text-neutral-100 font-bold">
                    {data.petPost.petName}
                  </Text>
                  <Text className="text-xl text-cyan-700 font-semibold">
                    {data.petPost.breed.name} -{" "}
                    {translatePetGender(data.petPost.sex)}
                  </Text>
                </View>

                <Text className="px-3 py-5 rounded-full bg-primary-color/30 text-cyan-700 font-bold">
                  {formatBreedSpecie(data.petPost.breed.specie as BREED_SPECIE)}
                </Text>
              </View>

              <View className="gap-y-3">
                {data.petPost.isVaccinated && (
                  <PetHealtComponent text="La mascota esta vacunada" />
                )}
                {data.petPost.isSterilized && (
                  <PetHealtComponent text="La mascota esta esterilizada" />
                )}
              </View>

              <Text className="text-slate-700 dark:text-neutral-100 text-justify">
                {data.petPost.description}
              </Text>
            </View>
          </View>
        </View>

        <View className="gap-y-5">
          <Text className="text-2xl text-slate-700 dark:text-neutral-100 font-bold">
            {isMyRequest ? "El Dueño" : "El Aplicante"}
          </Text>

          <View className="gap-x-5 flex-row items-center">
            {!profileImg ? (
              <NoProfilePicture />
            ) : (
              <View className="size-20 rounded-full">
                <Image
                  source={{ uri: profileImg }}
                  resizeMode="cover"
                  className="w-full h-full rounded-full"
                />
              </View>
            )}

            <View>
              <Text className="text-slate-700 dark:text-neutral-100 text-xl font-bold">
                {isMyRequest ? owner.displayName : requester.displayName}
              </Text>

              {!isMyRequest && (
                <View className="flex-row gap-x-1">
                  <Text className="text-slate-500 dark:text-neutral-400">Solicitud enviada:</Text>
                  <Text className="text-slate-500 dark:text-neutral-400">
                    {data.createdAt.toLocaleDateString()}
                  </Text>
                </View>
              )}
            </View>
          </View>

          <View className="gap-y-4">
            <UserInformationCard
              label="Email"
              value={!isMyRequest ? requester.email : owner.email}
              iconName="email"
            />
            <UserInformationCard
              label="Teléfono"
              value={!isMyRequest ? requester.phone : owner.phone}
              iconName="phone"
            />
            <UserInformationCard
              label="Dirección (mascota)"
              value={addressData?.address ?? "Ubicación desconocida"}
              iconName="location-history"
            />
          </View>
        </View>

        <View className="gap-y-5 bg-white dark:bg-neutral-900 px-5 py-7 rounded-xl">
          <View>
            <Text className="text-2xl text-slate-700 dark:text-neutral-100 font-bold">
              Datos de Aplicación
            </Text>
            <Text className="text-md text-slate-400 font-semibold">
              Respuestas del cuestionario de aplicación
            </Text>
          </View>

          <View className="gap-y-5">
            <HousingCard
              housingType={data.housingType}
              isOwned={data.isOwned}
              allowsPets={data.allowsPets}
              hasChildren={data.hasChildren}
            />

            <LifestyleCard
              hasAllergies={data.hasAllergies}
              allergyDetails={data.allergyDetails}
              hasOtherPets={data.hasOtherPets}
              otherPetsDetails={data.otherPetsDetails}
            />

            <CareCard
              petStayLocation={data.petStayLocation}
              hoursAlone={data.hoursAlone}
              travelPlan={data.travelPlan}
              acceptsFollowUpVisits={data.acceptsFollowUpVisits}
            />
          </View>
        </View>

        <View className="gap-y-3">
          <StatusButton
            readOnly={isMyRequest}
            initialStatus={currentStatus}
            onChange={setCurrentStatus}
          />
          {isMyRequest || (
            <StandarButton
              text="Guardar Cambios"
              onPress={() =>
                mutate({
                  requestId: requestId as string,
                  status: currentStatus!,
                })
              }
            />
          )}
        </View>
      </View>
      </ScrollView>
    );
}
