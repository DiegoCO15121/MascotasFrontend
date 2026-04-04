import { useController, useForm } from "react-hook-form";
import { confirmEmailDefaultValues } from "../../forms/confirm-email/confirm-email.default";
import { ConfirmEmailFormValuesType } from "../../forms/confirm-email/confirm-email.types";
import { confirmEmailRules } from "../../forms/confirm-email/confirm-email.rules";
import { useConfirmEmail } from "./useConfirmEmail";
import { useAuthStore } from "../../store/auth.store";

export const useConfirmEmailForm = () => {
  const {
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<ConfirmEmailFormValuesType>({
    defaultValues: confirmEmailDefaultValues,
  });

  const {
    field: { onChange, value },
  } = useController({ name: "token", control, rules: confirmEmailRules });

  const { mutate } = useConfirmEmail();
  const { userEmail } = useAuthStore();

  const submit = handleSubmit((data) => {
    if (!userEmail) return;
    mutate({ token: data.token, email: userEmail });
    reset();
  });

  return { errors, onChange, value, submit };
};
