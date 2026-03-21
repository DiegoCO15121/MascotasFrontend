import { usePickImage } from "@/shared/hooks/usePickImage";
import { Alert } from "react-native";

export const useImageField = (onChange: (uri: string) => void) => {
  const { pickImage } = usePickImage();

  const handlePickImage = async () => {
    const res = await pickImage();

    if (res?.error === "PERMISSION_DENIED") {
      Alert.alert("Permiso requerido", "Activa permisos");
      return;
    }

    if (res?.uri) {
      onChange(res.uri);
    }
  };

  return { handlePickImage };
};
