import { useController, UseControllerProps } from "react-hook-form";

export const useFieldController = (props: UseControllerProps<any>) => {
  const {
    field: { value, onChange },
  } = useController(props);

  return {
    value,
    onChange,
  };
};