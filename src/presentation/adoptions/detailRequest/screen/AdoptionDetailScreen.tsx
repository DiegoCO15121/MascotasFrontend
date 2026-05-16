import { View, Text } from "react-native";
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

export default function AdoptionDetailScreen() {
  const { postId } = useLocalSearchParams();
  const { data, isLoading, isError } = useGetAdoptionRequestDetail(
    postId as string,
  );
  const [currentStatus, setCurrentStatus] = useState<REQUEST_STATUS>()
  useAutoLoader(isLoading);

  useEffect(() => setCurrentStatus(data?.status), [data])

  /* const isMyRequest =  */

  if (isError) return <Redirect href={"/adoption"} />;

  if (data)
    return (
      <View className="gap-y-15 flex-1 mb-10">
        <View className="gap-y-5 bg-white px-3 py-7 rounded-xl">
          <View className="flex-row justify-between items-center">
            <Text className="text-slate-500 font-semibold">10-12-2099</Text>

            <View className="flex-row gap-x-2 rounded-full p-2 bg-slate-200">
              <Text className="font-bold text-slate-700">Estado:</Text>
              <Text className="text-orange-800 font-bold">Pendiente</Text>
            </View>
          </View>

          <View className="gap-y-8">
            <View className="items-center">
              <CarouselComponent
                images={["@/assets/perrofoca.jpg", "@/assets/perrofoca.jpg"]}
              />
            </View>

            <View className="gap-y-7">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-2xl text-slate-700 font-bold">
                    Mochi
                  </Text>
                  <Text className="text-xl text-cyan-700 font-semibold">
                    perrofoca - macho
                  </Text>
                </View>

                <Text className="px-3 py-5 rounded-full bg-primary-color/30 text-cyan-700 font-bold">
                  Perro
                </Text>
              </View>

              <View className="gap-y-3">
                <PetHealtComponent text="La mascota esta vacunada" />
                <PetHealtComponent text="La mascota esta esterilizada" />
              </View>

              <Text className="text-slate-700 text-justify">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius
                quia cupiditate in perferendis dolor doloribus culpa, autem at
                totam id. Exercitationem numquam ratione ab enim! Ratione animi
                reprehenderit eaque dicta?
              </Text>
            </View>
          </View>
        </View>

        <View className="gap-y-5">
          <Text className="text-2xl text-slate-700 font-bold">
            El Aplicante / El dueño
          </Text>

          <View className="gap-x-5 flex-row items-center">
            <View className="bg-gray-200 size-20 rounded-full" />

            <View>
              <Text className="text-slate-700 text-xl font-bold">Papalote</Text>
              <View className="flex-row gap-x-1">
                <Text className="text-slate-500">Solicitud enviada:</Text>
                <Text className="text-slate-500">10-22-2026</Text>
              </View>
            </View>
          </View>

          <View className="gap-y-4">
            <UserInformationCard
              label="Email"
              value="correo@generico.com"
              iconName="email"
            />
            <UserInformationCard
              label="Teléfono"
              value="+529514008000"
              iconName="phone"
            />
            <UserInformationCard
              label="Dirección"
              value="New york, lower mahatan, ESU"
              iconName="location-history"
            />
          </View>
        </View>

        <View className="gap-y-5 bg-white px-3 py-7 rounded-xl">
          <View>
            <Text className="text-2xl text-slate-700 font-bold">
              Datos de Aplicación
            </Text>
            <Text className="text-md text-slate-400 font-semibold">
              Respuestas de Omar para adoptar a perroFoca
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

        <>
        <StatusButton initialStatus={currentStatus} onChange={setCurrentStatus}  />
        </>

      </View>
    );
}
