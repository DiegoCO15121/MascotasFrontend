import { InputSearch } from "@/shared/ui/inputs";
import { SummaryCard, LoaderCard } from "@/shared/ui/cards";
import { View, Text, FlatList } from "react-native";
import { useGetPosts } from "../hooks/useGetPosts";

export default function Feed() {
  const { data, isLoading } = useGetPosts({
   
  });

  const posts = data?.data ?? [];

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingBottom: 40, gap: 20 }}
      ListHeaderComponent={
        <View className="gap-y-6">
          <InputSearch />

          <View className="gap-y-4">
            <Text className="bg-red-200 rounded-full py-1 px-3 text-red-800 font-bold max-w-3/12 text-center">
              Urgencia
            </Text>

            <Text className="text-xl font-semibold text-slate-700">
              Recientemente Pérdidos
            </Text>

            {/* {isLoading ? (
              <View className="size-80">
                <LoaderCard />
              </View>
            ) : (
              <FlatList
                horizontal
                data={posts}
                keyExtractor={(item) => item.id + "_horizontal"}
                renderItem={() => <MiniCard />}
                contentContainerStyle={{ gap: 20 }}
                showsHorizontalScrollIndicator={false}
              />
            )} */}
          </View>
          <View className="border border-slate-200 w-full" />
        </View>
      }
      renderItem={({ item }) =>
        isLoading ? (
          <View className="h-105 w-full">
            <LoaderCard />
          </View>
        ) : (
          <SummaryCard data={item} />
        )
      }
    />
  );
}
