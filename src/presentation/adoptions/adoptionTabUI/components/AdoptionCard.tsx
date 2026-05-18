import { View, Text, Pressable, Image } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { getAdoptionCardData } from "../utils/getAdoptionCardData";
import NoProfilePicture from "@/shared/ui/icons/NoProfilePicture";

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

  const currentStyle = styles[data.status];

  const requester = data ? getAdoptionCardData(data, false) : null;

  const owner = data ? getAdoptionCardData(data, true) : null;

  const profileImg = isMyRequest
    ? owner?.profileImageUrl
    : requester?.profileImageUrl;

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/adoption/detail/[requestId]",
          params: { requestId: data.id },
        })
      }
    >
      <View
        className={`flex-row rounded-lg outline-4 outline-dashed bg-white 
              ${currentStyle.outlineCard} items-center gap-x-8 relative py-4 px-4 min-h-20`}
      >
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

        <View className="gap-y-2 flex-1">
          <View className="flex-row">
            <Text>{!isMyRequest ? "Aplicante:" : "Dueño:"} </Text>
            <Text className="shrink">
              {!isMyRequest ? requester?.displayName : owner?.displayName}
            </Text>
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
