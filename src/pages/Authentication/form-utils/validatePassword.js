// src/utils/validatePassword.js
import { toast } from "react-toastify";

const validatePassword = (password) => {
  let errors = "";

  if (!/[A-Z]/.test(password)) {
    errors = "Password must contain at least one uppercase letter.";
    toast.error(errors);
    return false;
  }

  if (!/[a-z]/.test(password)) {
    errors = "Password must contain at least one lowercase letter.";
    toast.error(errors);
    return false;
  }

  if (!/[^a-zA-Z0-9]/.test(password)) {
    const errors = "Password must contain at least one special character.";
    toast.error(errors);
    return false;
  }

  return true;
};

export default validatePassword;
