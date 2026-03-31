export const validateEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email) || "Correo electrónico inválido";
};

export const validatePassword = (password: string) => {
  const hasLowercase = /[a-z]/;
  const hasUppercase = /[A-Z]/;
  const hasNumber = /\d/;
  const hasSpecialChar = /[@$!%*?&.#_\-]/;
  const hasMinLength = /^.{8,}$/;

  if (!hasMinLength.test(password)) {
    return "Debe tener al menos 8 caracteres";
  }
  if (!hasLowercase.test(password)) {
    return "Debe incluir una letra minúscula";
  }
  if (!hasUppercase.test(password)) {
    return "Debe incluir una letra mayúscula";
  }
  if (!hasNumber.test(password)) {
    return "Debe incluir un número";
  }
  if (!hasSpecialChar.test(password)) {
    return "Debe incluir un carácter especial";
  }

  return true;
};
