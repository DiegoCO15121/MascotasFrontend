import { View, Text, Pressable } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

type AdoptionCardProps = {
  isRequest: boolean;
};

const sytles = {
  accepted: "bg-green-200 text-green-800 ",
  rejected: "bg-red-200 text-red-800",
  pending: "bg-orange-200 text-orange-800",
};

export default function AdoptionCard({ isRequest }: AdoptionCardProps) {
  const router = useRouter()
  return (
    <Pressable
    onPress={() =>  router.push('/adoption/request/1/stepOneRequest')}
      className="flex-row p-7 rounded-lg outline-4 outline-dashed bg-white 
    outline-primary-color items-center gap-x-8 relative"
    >
      <View className="bg-gray-200 size-20 rounded-full" />

      <View className="gap-y-2 flex-1">
        <View className="flex-row">
          <Text>{isRequest ? "Aplicante:" : "Dueño:"} </Text>
          <Text className="shrink">Damian Sexo Gomez Morales</Text>
        </View>

        <Text className="shrink">Perro Foca </Text>
      </View>

      <Text
        className={`${isRequest ? sytles.accepted : sytles.rejected} absolute right-3 
        translate-y-8 font-semibold capitalize rounded-lg py-1 px-2`}
      >
        {isRequest ? "Aceptada" : "Rechazada"}
      </Text>
    </Pressable>
  );
}
