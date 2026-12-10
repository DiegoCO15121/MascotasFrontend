import { View, Text, Pressable } from "react-native";
import React, { useState } from "react";
import {
  Popover,
  PopoverBackdrop,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
} from "@/shared/ui/gluestack/popover";
import Ionicons from "@expo/vector-icons/Ionicons";
import { BREED_SPECIE } from "@/domain/breed/enum";

type PopoverVaccinesProps = {
  specie: BREED_SPECIE;
};

export default function PopoverVaccines({ specie }: PopoverVaccinesProps) {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <Popover
      isOpen={isOpen}
      onClose={handleClose}
      onOpen={handleOpen}
      placement="top"
      trigger={(triggerProps) => {
        return (
          <Pressable {...triggerProps}>
            <Ionicons
              name="information-circle-outline"
              size={24}
              color="#80c8ed"
            />
          </Pressable>
        );
      }}
    >
      <PopoverBackdrop />
      <PopoverContent>
        <PopoverArrow />
        <PopoverBody>
          <View className="gap-y-2">
            <Text className="text-primary-color text-center font-bold">
              Vacunas sugeridas
            </Text>
            {specie === BREED_SPECIE.DOG ? (
              <>
                <View className="flex-row gap-x-5 flex-1">
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Moquillo
                  </Text>
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Parvovirus
                  </Text>
                </View>
                <View className="flex-row gap-x-5 flex-1">
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Adenovirus
                  </Text>
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Rabia
                  </Text>
                </View>
              </>
            ) : (
              <>
                <View className="flex-row gap-x-5 flex-1">
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Panleucopenia felina
                  </Text>
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Calicivirus felino
                  </Text>
                </View>

                <View className="flex-row gap-x-5 flex-1">
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Herpesvirus felino
                  </Text>
                  <Text className="text-slate-700 dark:text-neutral-100 shrink text-center">
                    • Rabia
                  </Text>
                </View>
              </>
            )}
          </View>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}
