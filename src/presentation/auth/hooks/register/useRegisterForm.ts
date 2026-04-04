import { useForm } from "react-hook-form";
import { registerDefaultValues } from "../../forms/register/register.default";
import { RegisterFormValuesType } from "../../forms/register/register.types";
import { useRegister } from "./useRegister";
import { useAuthStore } from "../../store/auth.store";

export const useRegisterForm = () => {
  const methods = useForm<RegisterFormValuesType>({
    defaultValues: registerDefaultValues,
  });

  const { mutate } = useRegister();

  const { setUserEmail } = useAuthStore();

  const { trigger, handleSubmit } = methods;

  const validateStep1 = () => {
    return trigger([
      "firstName",
      "lastName",
      "name",
      "description",
      "phone",
      "profileImageUrl",
      "userType",
    ]);
  };

  const submit = handleSubmit((data) => {
    const { profileImageUrl, confirmPassword, ...registerData } = data;
    mutate(registerData);
    setUserEmail(data.email);
  });

  return {
    methods,
    validateStep1,
    submit,
  };
};
