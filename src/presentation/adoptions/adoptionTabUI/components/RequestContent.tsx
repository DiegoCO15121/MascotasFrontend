import AdoptionCard from "./AdoptionCard";
import { Text, View } from "react-native";
import React from "react";
import { FlatList } from "react-native-gesture-handler";
import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import EmptyRequest from "./EmptyRequest";
import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";

type RequestContentProps = {
  data: AdoptionRequestDataResponseType[];
  isFetchingNextPage: boolean;
  isLoading: boolean;
  isMyRequest: boolean;
  onEndReached: () => void;
};

type SkeletonItem = { id: string; isSkeleton: true };
type AdoptionItem = AdoptionRequestDataResponseType & { isSkeleton: false };

const SKELETON_DATA: SkeletonItem[] = Array.from({ length: 4 }, (_, i) => ({
  id: `skeleton-${i}`,
  isSkeleton: true as const,
}));

export default function RequestContent({
  data,
  isFetchingNextPage,
  isLoading,
  isMyRequest,
  onEndReached,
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
      contentContainerStyle={{
        gap: 40,
        /*  paddingVertical: 16, */
        paddingHorizontal: 10,
      }}
      ListHeaderComponent={
        <View className="items-center gap-y-2">
          {/* <View className="px-4 py-1.5 bg-primary-color/12 rounded-full">
            <Text className="text-primary-color text-center text-lg font-semibold tracking-widest uppercase">
              {isMyRequest? 'Mis Aplicaciones' : 'Mis Solicitudes'}
            </Text>
          </View> */}
          <Text className="text-slate-500 dark:text-neutral-400 text-md text-center">
            {isMyRequest
              ? "En esta sección puedes ver las aplicaciones que has hecho para adoptar mascotas."
              : "En esta sección puedes ver las solicitudes que te hacen para adoptar a tus mascotas."}
          </Text>
        </View>
      }
      renderItem={({ item }) =>
        item.isSkeleton ? (
          <View className="h-105 w-full"></View>
        ) : (
          <>
            <AdoptionCard isMyRequest={isMyRequest} data={item} />
          </>
        )
      }
      ListEmptyComponent={
        <View className="flex-1">
          <EmptyRequest myRequest={isMyRequest} />
        </View>
      }
      onEndReached={onEndReached}
      onEndReachedThreshold={0.4}
      ListFooterComponent={
        isFetchingNextPage ? <SecondarySpinner size={0.2} /> : null
      }
    />
  );
}
