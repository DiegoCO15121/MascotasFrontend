import React from "react";
import { View, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface EmptyStateProps {
  myRequest?: boolean;
}

export default function EmptyRequest({ myRequest = false }: EmptyStateProps) {
  const config = myRequest
    ? {
        icon: "send-clock-outline" as const,
        title: "Sin aplicaciones aún",
        description:
          "No has aplicado a ninguna solicitud todavía. Explora las solicitudes disponibles y envía tu primera aplicación.",
      /*   badge: "Mis Aplicaciones", */
      }
    : {
        icon: "inbox-arrow-down-outline" as const,
        title: "Sin solicitudes por ahora",
        description:
          "No tienes solicitudes recibidas en este momento. Cuando alguien te envíe una, aparecerá aquí.",
       /*  badge: "Mis Solicitudes", */
      };

  return (
    <View className="flex-1 items-center justify-center">
      

      <View className="relative mb-8">
        <View className="w-36 h-36 rounded-full bg-primary-color/10 items-center justify-center">
          <View className="w-24 h-24 rounded-full bg-primary-color/15 items-center justify-center">
            <MaterialCommunityIcons
              name={config.icon}
              size={44}
              color="#80c8ed"
            />
          </View>
        </View>

        <View className="absolute top-1 right-1 w-4 h-4 rounded-full bg-primary-color opacity-70" />
        <View className="absolute bottom-2 left-0 w-2.5 h-2.5 rounded-full bg-primary-color" />
      </View>

      <Text className="text-slate-700 dark:text-neutral-100 text-2xl font-bold text-center mb-3 leading-tight">
        {config.title}
      </Text>
      <Text className="text-slate-500 dark:text-neutral-400 text-sm text-center leading-relaxed max-w-xs">
        {config.description}
      </Text>

      <View className="h-0.5 w-12 rounded-full mt-8 bg-primary-color/50" />
    </View>
  );
}
