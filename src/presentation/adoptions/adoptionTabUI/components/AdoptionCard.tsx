import { View, Text, Pressable } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import { REQUEST_STATUS } from "@/domain/adoption/enums";

type AdoptionCardProps = {
  isMyRequest: boolean;
  data: AdoptionRequestDataResponseType;
};

const styles = {
  [REQUEST_STATUS.APPROVED]: {
    statusStyle: "bg-green-200 text-green-800",
    outlineCard: "outline-green-400",
  },

  [REQUEST_STATUS.REJECTED]: {
    statusStyle: "bg-red-200 text-red-800",
    outlineCard: "outline-red-400",
  },

  [REQUEST_STATUS.PENDING]: {
    statusStyle: "bg-orange-200 text-orange-800",
    outlineCard: "outline-orange-300",
  },

  [REQUEST_STATUS.CANCELLED]: {
    statusStyle: "bg-gray-200 text-gray-800",
    outlineCard: "outline-gray-400",
  },
};

export default function AdoptionCard({ isMyRequest, data }: AdoptionCardProps) {
  const router = useRouter();

  const userName = data.petPost.user.person
    ? `${data.petPost.user.person.firstName} ${data.petPost.user.person.lastName}`
    : `${data.petPost.user.shelter?.name}`;

  const currentStyle = styles[REQUEST_STATUS.CANCELLED];

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/adoption/detail/[postId]",
          params: { postId: data.id },
        })
      }
    >
      <View
        className={`flex-row rounded-lg outline-4 outline-dashed bg-white 
              ${currentStyle.outlineCard} items-center gap-x-8 relative py-4 px-4 min-h-20`}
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
          className={`${currentStyle.statusStyle} absolute right-3 
            bottom-3 font-semibold capitalize rounded-lg py-1 px-2`}
        >
          {data.status}
        </Text>
      </View>
    </Pressable>
  );
}
