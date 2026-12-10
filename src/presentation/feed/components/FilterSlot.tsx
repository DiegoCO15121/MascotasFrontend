import { View } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { RadioLabel } from "@/shared/ui/gluestack/radio";
import { POST_TYPE } from "@/domain/post/enums";
import { translatePostType } from "@/shared/lib/translatePostType";

type FilterSlotProps = {
  condition: boolean;
  postType?: POST_TYPE;
  iconName?: React.ComponentProps<typeof Ionicons>["name"];
};

export default function FilterSlot({
  condition,
  postType,
  iconName,
}: FilterSlotProps) {
  return (
    <View
      className={`p-3 rounded-lg shadow-lg flex-row gap-x-2 border-2 border-primary-color/30 ${
        condition ? "bg-primary-color" : "bg-neutral-100 dark:bg-neutral-800"
      }`}
    >
      <Ionicons
        name={iconName}
        size={30}
        color={condition && condition !== undefined ? "#fff" : "#80c8ed"}
      />

      {/* {postType && (
        <RadioLabel
          className={`text-xl font-semibold ${
            condition && condition !== undefined
              ? "text-white"
              : "text-primary-color"
          }`}
        >
          {translatePostType(postType)}
        </RadioLabel>
      )} */}
    </View>
  );
}
