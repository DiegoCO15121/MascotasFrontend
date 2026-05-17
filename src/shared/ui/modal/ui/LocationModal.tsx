import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalBody,
} from "@/shared/ui/gluestack/modal";
import { Text, View } from "react-native";
import AppMapView from "@/shared/ui/appMapView/AppMapView";
import { StandarButton } from "@/shared/ui/buttons";
import { useState, useEffect } from "react";
import { FieldValues, Path, type Control, useController } from "react-hook-form";

type LocationValue = {
  latitude: number;
  longitude: number;
};

type LocationModalProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;           
  title?: string;           
  isLostMap?: boolean;      
};

export default function LocationModal<T extends FieldValues>({
  control,
  name,
  title = "Confirma la ubicación",
  isLostMap = false,
}: LocationModalProps<T>) {
  const { showModal, setShowModal } = useModalStore();

  const {
    field: { onChange, value },
  } = useController<T>({ control, name });

  const [currentLocation, setCurrentLocation] = useState<LocationValue>(value);

  useEffect(() => {
    if (value) setCurrentLocation(value);
  }, [value]);

  const handleConfirmLocation = () => {
    onChange(currentLocation);
    setShowModal(false);
  };

  return (
    <Modal
      isOpen={showModal}
      onClose={() => {
        setShowModal(false);
        setCurrentLocation(value);
      }}
      size="lg"
    >
      <ModalBackdrop />
      <ModalContent>
        <ModalHeader>
          <Text className="text-primary-color text-lg font-bold shrink text-center">
            {title}
          </Text>
          <ModalCloseButton>
            <FontAwesome name="close" size={24} color="#80c8ed" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody className="mt-10">
          <View className="gap-y-10">
            <View className="w-full h-60">
              <AppMapView
                isLostMap={isLostMap}
                onChangeLocation={setCurrentLocation}
                latitude={currentLocation.latitude}
                longitude={currentLocation.longitude}
              />
            </View>
            <StandarButton
              text="Confirmar Ubicación"
              onPress={handleConfirmLocation}
            />
          </View>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}