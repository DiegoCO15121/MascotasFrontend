import { View, Text, Pressable, Image } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { getAdoptionCardData } from "../utils/getAdoptionCardData";
import NoProfilePicture from "@/shared/ui/icons/NoProfilePicture";
import { translateAdoptionStatus } from "@/shared/lib/translateAdoptionStatus";
import { FontAwesome } from "@expo/vector-icons";

type AdoptionCardProps = {
  isMyRequest: boolean;
  data: AdoptionRequestDataResponseType;
};

const statusConfig = {
  [REQUEST_STATUS.APPROVED]: {
    badge: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-400",
    outline: "outline-emerald-300",
  },
  [REQUEST_STATUS.REJECTED]: {
    badge: "bg-red-100 text-red-600",
    dot: "bg-red-400",
    outline: "outline-red-300",
  },
  [REQUEST_STATUS.PENDING]: {
    badge: "bg-amber-100 text-amber-700",
    dot: "bg-amber-400",
    outline: "outline-amber-300",
  },
  [REQUEST_STATUS.CANCELLED]: {
    badge: "bg-slate-100 dark:bg-neutral-950 text-slate-500 dark:text-neutral-400",
    dot: "bg-slate-300 dark:bg-neutral-700",
    outline: "outline-slate-200",
  },
};

export default function AdoptionCard({ isMyRequest, data }: AdoptionCardProps) {
  const router = useRouter();
  const config = statusConfig[data.status];
  const requester = data ? getAdoptionCardData(data, false) : null;
  const owner = data ? getAdoptionCardData(data, true) : null;
  const profileImg = isMyRequest
    ? owner?.profileImageUrl
    : requester?.profileImageUrl;
  const displayName = isMyRequest ? owner?.displayName : requester?.displayName;
  const label = isMyRequest ? "Dueño" : "Aplicante";

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/adoption/detail/[requestId]",
          params: { requestId: data.id },
        })
      }
      className="active:opacity-75"
    >
      <View
        className={`flex-row bg-white dark:bg-neutral-900 rounded-2xl outline-3 outline-dashed ${config.outline} 
    items-center px-4 py-4 gap-x-4 shadow-sm shadow-slate-200`}
      >
        <View className="size-17 rounded-full overflow-hidden bg-slate-100 dark:bg-neutral-950 shrink-0">
          {profileImg ? (
            <Image
              source={{ uri: profileImg }}
              resizeMode="cover"
              className="w-full h-full"
            />
          ) : (
            <View className="w-full h-full items-center justify-center">
              <NoProfilePicture />
            </View>
          )}
        </View>

        <View className="flex-1 gap-y-1">
          <Text className="text-md text-slate-400 font-semibold uppercase tracking-widest">
            {label}
          </Text>
          <Text
            className="text-slate-800 dark:text-neutral-100 font-semibold text-md leading-tight"
            numberOfLines={1}
          >
            {displayName}
          </Text>
          <View className="flex-row items-center gap-x-1 mt-0.5">
            <FontAwesome name="paw" size={12} color="#62748e" />
            <Text className="text-md text-slate-500 dark:text-neutral-400" numberOfLines={1}>
              {data.petPost.petName}
            </Text>
          </View>
        </View>

        <View
          className={`flex-row items-center gap-x-1.5 px-2.5 py-1.5 rounded-xl ${config.badge}`}
        >
          <View className={`size-2 rounded-full ${config.dot}`} />
          <Text className="text-md font-semibold capitalize text-slate-700 dark:text-neutral-100">
            {translateAdoptionStatus(data.status)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
