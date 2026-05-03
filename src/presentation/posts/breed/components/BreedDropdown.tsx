
import { Breed } from "@/domain/breed/entities/Breed";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";

type BreedDropdownProps = {
  data: Breed[];
  selectedId: string;
  isLoading: boolean;
  onSelect: (breed: Breed) => void;
};

export function BreedDropdown({
  data,
  selectedId,
  isLoading,
  onSelect,
}: BreedDropdownProps) {
  console.log(data)
  return (
    
    <View
      className="border border-slate-200 rounded-lg bg-white shadow-md overflow-hidden"
      style={{ maxHeight: 220 }}
    >
      {isLoading ? (
        <View className="items-center justify-center py-6">
          <ActivityIndicator size="small" color="#3b82f6" />
          <Text className="text-slate-400 text-sm mt-2">Cargando...</Text>
        </View>
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled" bounces={false}>
          {data.length === 0 ? (
            <View className="items-center justify-center py-6">
              <Feather name="inbox" size={24} color="#cbd5e1" />
              <Text className="text-slate-400 text-sm mt-2">
                Sin resultados
              </Text>
            </View>
          ) : (
            data.map((item, index) => {
              const isSelected = selectedId === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => onSelect(item)}
                  activeOpacity={0.7}
                  className={[
                    "flex-row items-center px-4 py-3 gap-x-3",
                    index !== data.length - 1
                      ? "border-b border-slate-100"
                      : "",
                    isSelected ? "bg-blue-50" : "",
                  ].join(" ")}
                >
                  {/* <Feather
                    name="tag"
                    size={14}
                    color={isSelected ? "#3b82f6" : "#94a3b8"}
                  /> */}
                  <Text
                    className={[
                      "flex-1 text-sm",
                      isSelected
                        ? "text-blue-600 font-semibold"
                        : "text-slate-700",
                    ].join(" ")}
                  >
                    {item.name}
                  </Text>
                  {isSelected ? (
                    <Feather name="check" size={14} color="#3b82f6" />
                  ) : null}
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      )}
    </View>
  );
}
