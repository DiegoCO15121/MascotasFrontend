import React, { PropsWithChildren } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { createPostDefaultValues } from "../form/createPost.default";

export default function CreatePostProvider({ children }: PropsWithChildren) {
  const methods = useForm<CreatePostFormValuesType>({
    defaultValues: createPostDefaultValues,
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
}
