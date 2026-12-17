export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export type LoginValues = { email: string; password: string };

export type RegisterValues = LoginValues & {
  fullName: string;
  confirmPassword: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailError(email: string) {
  if (!email.trim()) return "Email is required.";
  if (!EMAIL_PATTERN.test(email.trim())) return "Enter a valid email address.";
}

export function validateLogin(values: LoginValues) {
  const errors: FieldErrors<LoginValues> = {};
  const email = emailError(values.email);
  if (email) errors.email = email;
  if (!values.password) errors.password = "Password is required.";
  return errors;
}

export function validateRegister(values: RegisterValues) {
  const errors: FieldErrors<RegisterValues> = {};
  if (!values.fullName.trim()) errors.fullName = "Full name is required.";
  const email = emailError(values.email);
  if (email) errors.email = email;
  if (!values.password) {
    errors.password = "Password is required.";
  } else if (
    values.password.length < 8 ||
    !/[a-zA-Z]/.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    errors.password = "Use at least 8 characters with a letter and a number.";
  }
  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
}

export function readForm<K extends string>(form: HTMLFormElement, keys: K[]) {
  const data = new FormData(form);
  return Object.fromEntries(
    keys.map((key) => [key, String(data.get(key) ?? "")]),
  ) as Record<K, string>;
}
