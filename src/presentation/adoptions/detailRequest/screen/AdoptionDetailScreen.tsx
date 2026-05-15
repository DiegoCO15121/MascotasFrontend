import { View, Text } from "react-native";
import React from "react";
import CarouselComponent from "@/shared/ui/paralax/CarouselComponent";
import PetHealtComponent from "../components/PetHealtComponent";
import UserInformationCard from "../components/UserInformationCard";

export default function AdoptionDetailScreen() {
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
                <Text className="text-2xl text-slate-700 font-bold">Mochi</Text>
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

        <View className="gap-x-7 flex-row items-center">
          <View className="bg-gray-200 size-20 rounded-full" />

          <View>
            <Text>Papalote</Text>
            <Text>10-22-2026</Text>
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

       
       
      </View>
    </View>
  );
}
