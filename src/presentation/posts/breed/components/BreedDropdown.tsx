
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
  return (
    
    <View
      className="border border-slate-200 rounded-lg bg-white shadow-md overflow-hidden"
      style={{ maxHeight: 220 }}
    >
      {isLoading ? (
        <View className="items-center justify-center py-6">
          <ActivityIndicator size="small" color="#80c8ed" />
          <Text className="text-slate-400 text-sm mt-2">Cargando...</Text>
        </View>
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled" bounces={false}>
          {data.length === 0 ? (
            <View className="items-center justify-center py-6">
              <Feather name="inbox" size={24} color="#80c8ed" />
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
                  onPress={() => {
                    console.log('Presionado')
                    onSelect(item)
                  }}
                  activeOpacity={0.7}
                  className={[
                    "flex-row items-center px-4 py-3 gap-x-3",
                    index !== data.length - 1
                      ? "border-b border-slate-100"
                      : "",
                    isSelected ? "bg-blue-50" : "",
                  ].join(" ")}
                >

                  <Text
                    className={[
                      "flex-1 text-sm",
                      isSelected
                        ? "text-primary-color font-semibold"
                        : "text-slate-700",
                    ].join(" ")}
                  >
                    {item.name}
                  </Text>
                  {isSelected ? (
                    <Feather name="check" size={14} color="#80c8ed" />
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
