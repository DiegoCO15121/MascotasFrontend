import { InputSearch } from "@/shared/ui/inputs";
import { LoaderCard, SummaryCard } from "@/shared/ui/cards";
import { View } from "react-native";

export default function MyPostsScreen() {
  return (
    <View className="gap-y-10 ">
      <View className="fixed z-50">
        <InputSearch />
      </View>

      {/* Cambiar por flatlist */}
      <View className="gap-y-15">
        {/* <SummaryCard /> */}
        <View className=" w-full h-80">
          <LoaderCard />
        </View>
        {/* <SummaryCard />
        <SummaryCard /> */}
      </View>
    </View>
  );
}
