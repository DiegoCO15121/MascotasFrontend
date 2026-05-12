import { useController, useForm } from "react-hook-form";
import { RequestFormDefaultValues } from "../form/request.default";
import { RequestFormType } from "../form/request.types";

export const useCreateAdoptionRequestForm = () => {
  const methods = useForm<RequestFormType>({
    defaultValues: RequestFormDefaultValues,
  });

  const {
    field: { value: valueAcceptsVisitis, onChange: onChangeAcceptsVisitis },
  } = useController<RequestFormType, 'acceptsFollowUpVisits'>({
    control: methods.control,
    name: "acceptsFollowUpVisits",
  });

  const { handleSubmit } = methods;

  const submit = handleSubmit(async (data) => {});

  return { methods, submit, valueAcceptsVisitis, onChangeAcceptsVisitis };
};
