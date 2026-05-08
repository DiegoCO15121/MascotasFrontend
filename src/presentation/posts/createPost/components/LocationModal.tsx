import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/shared/ui/gluestack/modal";
import { Text, View } from "react-native";
import AppMapView from "@/shared/ui/appMapView/AppMapView";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { type Control, useController } from "react-hook-form";
import { StandarButton } from "@/shared/ui/buttons";
import { useState, useEffect } from "react";
import { POST_TYPE } from "@/domain/post/enums";

type LocationModalProps = {
  control: Control<CreatePostFormValuesType>;
  postType: POST_TYPE
};

export default function LocationModal({ control, postType }: LocationModalProps) {
  const { showModal, setShowModal } = useModalStore();
  const {
    field: { onChange, value },
  } = useController<CreatePostFormValuesType, "location">({
    control,
    name: "location",
  });

  const [currentLocation, setCurrentLocation] = useState(value);

  useEffect(() => {
    if (value) {
      setCurrentLocation(value);
    }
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
            Confirma la ubicación de la mascota
          </Text>

          <ModalCloseButton>
            <FontAwesome name="close" size={24} color="#80c8ed" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody className="mt-10">
          <View className="gap-y-10">
            <View className="w-full h-60">
              <AppMapView
                isLostMap={postType === POST_TYPE.LOST}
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
