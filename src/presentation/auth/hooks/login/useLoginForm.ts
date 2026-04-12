import { useForm } from "react-hook-form";
import { LoginFormValuesType } from "../../forms/login/login.types";
import { loginDefaultValues } from "../../forms/login/login.default";
import { useLogin } from "./useLogin";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

export const useLoginForm = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormValuesType>({ defaultValues: loginDefaultValues });

  const { mutate, isPending } = useLogin();
  useAutoLoader(isPending);

  const submit = handleSubmit((data) => {
    mutate(data);
  });

  return { control, errors, submit };
};
