import React, { PropsWithChildren } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { updatePostDefaultValues } from "../form/updatePost.values";
import { UpdatePostFormValuesType } from "../form/updatePost.type";

export default function UpdatePostFormProvider({
  children,
}: PropsWithChildren) {
  const methods = useForm<UpdatePostFormValuesType>({
    defaultValues: updatePostDefaultValues,
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
}
