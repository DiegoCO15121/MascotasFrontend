import { StandarButton } from "@/shared/ui/buttons";
import { useButtonColdown } from "@/shared/loading/hooks/useButtonCooldown";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
} from "@/shared/ui/gluestack/form-control";
import DashedOTPInput from "../components/input/DashedOTPInput";
import { useConfirmEmailForm } from "../hooks";
import { useResendConfirmEmail } from "../hooks";
import { useAuthStore } from "../store/auth.store";
import { View, Text, Image } from "react-native";
import React from "react";

export default function ConfirmEmailScreen() {
  const { errors, onChange, value, submit } = useConfirmEmailForm();
  const { userEmail } = useAuthStore();
  const { handleResendEmail } = useResendConfirmEmail();
  const { handlePress, isActive, seconds } = useButtonColdown({
    onPressFn: () => handleResendEmail(userEmail),
  });

  return (
    <View className="flex-1 items-center gap-y-10">
      <View className="mx-auto mt-15">
        <Image
          source={require("../../../../assets/appImages/logo.png")}
          style={{ width: 300, height: 150 }}
        />
      </View>

      <View className="gap-y-4">
        <Text className="text-3xl font-bold text-slate-700 dark:text-neutral-100 text-center">
          Verifica tu Email
        </Text>

        <Text className="text-center text-xl text-slate-500 dark:text-neutral-400">
          Hemos mandado un código de verificación de 6 dígitos a tu correo. Por
          favor ingresalo para verificar tu cuenta.
        </Text>
      </View>

      <View className="gap-y-2">
        <FormControl isInvalid={!!errors.token}>
          <DashedOTPInput onChange={onChange} value={value} submit={submit} />
          <FormControlError>
            <FormControlErrorText className="text-md i">
              {errors?.token?.message}
            </FormControlErrorText>
          </FormControlError>
        </FormControl>
      </View>

      <View className="items-center gap-y-3">
        <Text className="text-primary-color  bg-gray-200 dark:bg-neutral-800 py-1 px-2 rounded-xl font-bold">
          ¿No recibiste el código o este expiró?
        </Text>

        <StandarButton
          onPress={handlePress}
          isLoading={isActive}
          counter={seconds}
          text="Reenviar Código"
          loadingText="Para solicitar otro código espera:"
        />
      </View>
    </View>
  );
}
