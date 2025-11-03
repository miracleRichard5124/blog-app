export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+$/;
  return regex.test(email);
}

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateNotEmpty = (...fields) => {
  return fields.every((f) => f.trim() !== "");
}