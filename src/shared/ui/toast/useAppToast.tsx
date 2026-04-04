import { Toast, ToastTitle, useToast, ToastDescription } from ".";

type ToastType = "success" | "error" | "warning" | "info";

function getToastStyles(type: ToastType) {
  switch (type) {
    case 'success':
      return 'bg-green-500 rounded-xl px-4 py-3 shadow-lg';
    case 'error':
      return 'bg-red-500 rounded-xl px-4 py-3 shadow-lg';
    case 'warning':
      return 'bg-yellow-500 rounded-xl px-4 py-3 shadow-lg';
    case 'info':
    default:
      return 'bg-blue-500 rounded-xl px-4 py-3 shadow-lg';
  }
}

interface ShowToastProps {
  title: string;
  description?: string;
  type?: ToastType;
  duration?: number;
  placement?: "top" | "bottom";
}

export const useAppToast = () => {
  const toast = useToast();

  const showToast = ({
    title,
    description,
    type = "success",
    duration = 3000,
    placement = "top",
  }: ShowToastProps) => {
    const id = Math.random().toString();

    toast.show({
      id,
      placement,
      duration,
      render: () => {
        return (
          <Toast nativeID={`toast-${id}`} action={type} className={getToastStyles(type)}>
            <ToastTitle className="text-white text-center">{title}</ToastTitle>

            {description && <ToastDescription className="text-white">{description}</ToastDescription>}
          </Toast>
        );
      },
    });
  };

  return { showToast };
};
