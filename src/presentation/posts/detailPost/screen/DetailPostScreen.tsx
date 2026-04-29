import { View, Text, Image } from "react-native";
import React, { useRef } from "react";
import PetDetailCard from "../components/PetDetailCard";
import { StandarButton } from "@/shared/ui/buttons";
import AppMapView from "@/shared/ui/appMapView/AppMapView";
import { BottomSheetRef } from "@/shared/ui/gluestack/bottomsheet";
import CustomBottomSheet from "../components/CustomBottomSheet";

export default function DetailPostScreen() {
  const bottomSheetRef = useRef<BottomSheetRef | null>(null);
  return (
    <View className="gap-y-10 mb-10 flex-1">
      <View className="items-center">
        <Image
          source={require("@/assets/perrofoca.jpg")}
          className="w-full h-90 rounded-2xl"
          resizeMode="cover"
        />
      </View>

      <View className="bg-white rounded-xl p-10 gap-y-5">
        <View className="flex-row">
          <Text
            className="bg-red-200 rounded-full py-1 px-3  
          text-red-800 font-bold  text-center uppercase text-xl"
          >
            Pérdida
          </Text>
        </View>
        <Text className="text-lg text-slate-700 text-justify">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Impedit
          debitis delectus et suscipit nobis tempora ea ratione magni, tenetur
          officia corporis quidem libero dolorem distinctio in quos quas, sunt
          doloremque! Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </Text>
      </View>

      <View className="bg-white rounded-lg p-10 gap-y-10 flex-1">
        <View className="gap-y-3">
          <Text className="text-3xl font-black text-slate-700">Perro Foca</Text>
          <Text className="font-bold text-lg text-primary-color">
            Raza: Foca y perro :0
          </Text>
        </View>

        <View className="gap-y-3 flex-1">
          <View className="gap-x-3 flex-row">
            <PetDetailCard title="Gender" data="Male" />
            <PetDetailCard title="Nacimiento" data="2019" />
          </View>
          <View className="gap-x-3 flex-row">
            <PetDetailCard title="Tamaño" data="Mediano" />
            <PetDetailCard title="Color" data="Cáfe" />
          </View>
        </View>

        <View>
          <StandarButton text="Enviar solicitud"  onPress={() => bottomSheetRef.current?.open()} />
        </View>
      </View>

      <View className="flex-1 gap-y-7">
        <View className="gap-y-5">
          <Text className="text-2xl text-slate-700 font-bold">
            Nombre del dueño
          </Text>

          <Text className="text-slate-500 text-justify text-lg">
            Descripcion del refugio en caso de que el que posteo sea refugio.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit
            mollitia repudiandae nostrum qui omnis eum doloribus expedita,
            molestiae velit esse asperiores nemo ipsa aspernatur enim voluptatem
            ullam voluptate recusandae praesentium.
          </Text>
        </View>

        <View className="gap-y-5">
          <View>
            <Text className="text-slate-500 font-bold text-xl">Ubicación</Text>
            <Text className="text-primary-color font-semibold text-lg">
              New York, Lower Manhattan, ESU
            </Text>
          </View>

          <View className="w-full h-70">
            <AppMapView
              latitude={17.074145120215753}
              longitude={-96.72309607023104}
            />
          </View>
        </View>
      </View>

      <CustomBottomSheet bottomSheetRef={bottomSheetRef} />
    </View>
  );
}
