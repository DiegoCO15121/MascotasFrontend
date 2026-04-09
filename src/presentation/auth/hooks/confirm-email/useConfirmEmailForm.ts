import { useController, useForm } from "react-hook-form";
import { confirmEmailDefaultValues } from "../../forms/confirm-email/confirm-email.default";
import { ConfirmEmailFormValuesType } from "../../forms/confirm-email/confirm-email.types";
import { confirmEmailRules } from "../../forms/confirm-email/confirm-email.rules";
import { useConfirmEmail } from "./useConfirmEmail";
import { useAuthStore } from "../../store/auth.store";
import { useSpinnerStore } from "@/shared/loading/store/spinner.store";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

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

  const { mutate, isPending } = useConfirmEmail();
  const { userEmail } = useAuthStore();

  useAutoLoader(isPending);
  
  const submit = handleSubmit((data) => {
    if (!userEmail) return;
    mutate({ token: data.token, email: userEmail });
    reset();
  });

  return { errors, onChange, value, submit };
};
