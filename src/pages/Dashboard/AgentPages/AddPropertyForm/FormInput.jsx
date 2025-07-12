const FormInput = ({
  label,
  name,
  register,
  required,
  type = "text",
  readOnly = false,
  defaultValue = "",
  placeholder = "",
  error,
}) => (
  <div>
    <label className="font-medium text-gray-800">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      {...register(name, required && { required: `${label} is required` })}
      readOnly={readOnly}
      defaultValue={defaultValue}
      className={`w-full mt-1 border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#077F46] ${
        readOnly ? "bg-gray-100" : ""
      }`}
    />
    {error && <p className="text-red-500 text-sm">{error.message}</p>}
  </div>
);

export default FormInput;
