// src/components/shared/FormInput.jsx
import React from "react";

const FormInput = ({
  label,
  type = "text",
  name,
  placeholder,
  register,
  errors,
  validation,
}) => {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block mb-1 text-sm md:text-base font-medium"
      >
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name, validation)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#077F46]"
      />
      {errors[name] && (
        <p className="text-sm text-red-500 mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );
};

export default FormInput;
