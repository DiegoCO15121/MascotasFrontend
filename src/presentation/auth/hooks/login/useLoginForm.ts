import { useForm } from "react-hook-form";
import { LoginFormValuesType } from "../../forms/login/login.types";
import { loginDefaultValues } from "../../forms/login/login.default";
import { useLogin } from "./useLogin";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useAuthStore } from "../../store/auth.store";

export const useLoginForm = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormValuesType>({ defaultValues: loginDefaultValues });
  const { setUserEmail, clearUserEmail } = useAuthStore();

  const { mutate, isPending, isSuccess } = useLogin();
  useAutoLoader(isPending);

  const submit = handleSubmit((data) => {
    mutate(data);

    if (!isSuccess) {
      setUserEmail(data.email);
    }
  });

  if (isSuccess) {
    clearUserEmail();
  }

  return { control, errors, submit };
};
