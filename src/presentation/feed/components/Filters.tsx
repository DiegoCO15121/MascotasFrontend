import { Pressable, Text, View } from "react-native";
import React from "react";
import { Radio, RadioGroup } from "@/shared/ui/gluestack/radio";
import FilterSlot from "./FilterSlot";
import { Entypo } from "@expo/vector-icons";
import { POST_TYPE } from "@/domain/post/enums";

type FiltersProps = {
  value: POST_TYPE | "";
  onChange: React.Dispatch<React.SetStateAction<POST_TYPE | "">>;
};

export default function Filters({ value, onChange }: FiltersProps) {
  const isCat = value === POST_TYPE.ADOPTION;

  return (
    <RadioGroup value={value} onChange={onChange}>
      <View className="gap-y-4 ">
        <View className="flex-row gap-x-6">
          <Radio value={''}>
            <FilterSlot
              iconName="grid-outline"
              condition={value === ''}
             /*  postType={POST_TYPE.ADOPTION} */
            />
          </Radio>

          <Radio value={POST_TYPE.ADOPTION}>
            <FilterSlot
              iconName="heart"
              condition={isCat}
              postType={POST_TYPE.ADOPTION}
            />
          </Radio>

          <Radio value={POST_TYPE.LOST}>
            <FilterSlot
              iconName={"alert-circle"}
              condition={!isCat && value !== ""}
              postType={POST_TYPE.LOST}
            />
          </Radio>
        </View>

        {/* {value !== "" && (
          <Pressable
            className="flex-row items-center justify-center bg-red-300 p-1 rounded-lg shadow-md shadow-red-200"
            onPress={() => onChange("")}
          >
            <Entypo name="cross" size={18} color="#9f0712" />
            <Text className="text-red-800 text-md">Eliminar filtros</Text>
          </Pressable>
        )} */}
      </View>
    </RadioGroup>
  );
}
