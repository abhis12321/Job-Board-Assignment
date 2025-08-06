const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[+]?[1-9][\d]{0,15}$/,
};

// Email validation
export const validateEmail = (email) => {
  if (!email) return "Email is required";
  if (!VALIDATION.EMAIL_REGEX.test(email))
    return "Please enter a valid email address";
  return null;
};

// Password validation
export const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters long`;
  }
  return null;
};
