import ActionButton from "@/shared/ui/buttons/ActionButton";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalBody,
} from "@/shared/ui/gluestack/modal";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Text, View } from "react-native";
import { useDeletePost } from "../hooks/useDeletePost";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

type DeleteMyPostModalProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  postId: string;
};

export default function DeleteMyPostModal({
  isOpen,
  setIsOpen,
  postId,
}: DeleteMyPostModalProps) {
  const { mutate, isPending } = useDeletePost();

  useAutoLoader(isPending);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        setIsOpen(false);
      }}
      size="lg"
    >
      <ModalBackdrop />

      <ModalContent>
        <ModalHeader className="justify-end">
          <ModalCloseButton>
            <FontAwesome name="close" size={24} color="#80c8ed" />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody>
          <View className="gap-y-7">
            <View className="gap-y-3">
              <Text className="font-bold text-red-600 text-center text-xl">
                ¿Estas seguro que deseas eliminar este post?
              </Text>
              <Text className="text-slate-400 text-justify">
                Esta acción es irreversible y los datos del post se perderán
              </Text>
            </View>

            <ActionButton
              action={"delete"}
              onPress={() => {
                mutate(postId);
                setIsOpen(false);
              }}
            />
          </View>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
