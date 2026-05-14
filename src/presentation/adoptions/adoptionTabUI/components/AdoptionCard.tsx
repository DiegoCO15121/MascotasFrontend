import { View, Text, Pressable } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";

type AdoptionCardProps = {
  isMyRequest: boolean;
  data: AdoptionRequestDataResponseType;
};

const sytles = {
  accepted: "bg-green-200 text-green-800 ",
  rejected: "bg-red-200 text-red-800",
  pending: "bg-orange-200 text-orange-800",
};

export default function AdoptionCard({ isMyRequest, data }: AdoptionCardProps) {
  const router = useRouter();

  const userName = data.petPost.user.person
    ? `${data.petPost.user.person.firstName} ${data.petPost.user.person.lastName}`
    : `${data.petPost.user.shelter?.name}`;

  return (
    <Pressable
    /*  onPress={} */
    >
      <View
        className="flex-row rounded-lg outline-4 outline-dashed bg-white 
  outline-primary-color items-center gap-x-8 relative py-4 px-4 min-h-20"
      >
        <View className="bg-gray-200 size-20 rounded-full" />

        <View className="gap-y-2 flex-1">
          <View className="flex-row">
            <Text>{!isMyRequest ? "Aplicante:" : "Dueño:"} </Text>
            <Text className="shrink">{userName}</Text>
          </View>

          <Text className="shrink">{data.petPost.petName}</Text>
        </View>

        <Text
          className={`${isMyRequest ? sytles.accepted : sytles.rejected} absolute right-3 
  bottom-3 font-semibold capitalize rounded-lg py-1 px-2`}
        >
          {isMyRequest ? "Aceptada" : "Rechazada"}
        </Text>
      </View>
    </Pressable>
  );
}
