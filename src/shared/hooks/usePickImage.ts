import { pickImageFromLibrary } from "@/infrastructure/device/imagePicker";

export const usePickImage = () => {
  const pickImage = async () => {
    const response = await pickImageFromLibrary();

    if (response.error === "PERMISSION_DENIED") {
      return { error: "PERMISSION_DENIED" };
    }

    if (!response.result?.canceled) {
      return { uri: response.result?.assets[0].uri };
    }

    return null;
  };

  return { pickImage };
};
