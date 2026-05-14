import AdoptionCard from "./AdoptionCard";
import { View } from "react-native";
import React from "react";
import { FlatList } from "react-native-gesture-handler";
import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import { LoaderCard } from "@/shared/ui/cards";

type RequestContentProps = {
  data: AdoptionRequestDataResponseType[];
  isLoading: boolean;
  isMyRequest: boolean;
};

type SkeletonItem = { id: string; isSkeleton: true };
type AdoptionItem = AdoptionRequestDataResponseType & { isSkeleton: false };

const SKELETON_DATA: SkeletonItem[] = Array.from({ length: 4 }, (_, i) => ({
  id: `skeleton-${i}`,
  isSkeleton: true as const,
}));

export default function RequestContent({
  data,
  isLoading,
  isMyRequest,
}: RequestContentProps) {
  const request: (SkeletonItem | AdoptionItem)[] = isLoading
    ? SKELETON_DATA
    : data.map((item) => ({
        ...item,
        isSkeleton: false as const,
      }));

  return (
    <FlatList
      data={request}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{  gap: 40, paddingVertical: 16, paddingHorizontal:10 }}
      renderItem={({ item }) =>
        item.isSkeleton ? (
          <View className="h-105 w-full">
          </View>
        ) : (
          <>
          <AdoptionCard isMyRequest={isMyRequest} data={item} />
          </>
        )
      }
    />
  );
}
