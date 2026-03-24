import { useForm } from "react-hook-form";
import { registerDefaultValues } from "../forms/register/register.default";
import { RegisterFormValuesType } from "../forms/register/register.types";

export const useRegisterForm = () => {
  const methods = useForm<RegisterFormValuesType>({
    defaultValues: registerDefaultValues,
  });

  const { trigger, handleSubmit } = methods;

  const validateStep1 = () => {
    return trigger([
      "firstName",
      "lastName",
      "name",
      "description",
      "phone",
      "profileImageUrl",
      "type",
    ]);
  };

  const submit = handleSubmit(async (data) => {
    /* await registerUser(data); */
  });

  return {
    methods,
    validateStep1,
    submit,
  };
};
