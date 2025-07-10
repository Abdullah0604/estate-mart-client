import React from "react";
import { useForm } from "react-hook-form";
import FormInput from "../shared-input/FormInput.jsx";
import Lottie from "lottie-react";
import registerAnimation from "../../../assets/lotties/auth.json";
import { toast } from "react-toastify";
import { Link } from "react-router";
import validatePassword from "../form-utils/validatePassword.js";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const password = data.password;
    // Validate password
    const isValidPassword = validatePassword(password);
    if (!isValidPassword) return;

    if (!data.image[0]) {
      toast.error("Profile image is required.");
      return;
    }

    console.log("Form data:", data);
    toast.success("Registration successful (demo)");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row w-full max-w-5xl overflow-hidden">
        {/* Left - Lottie */}
        <div className="md:w-1/2 p-6 flex items-center justify-center bg-green-50">
          <Lottie
            animationData={registerAnimation}
            loop
            className="w-80 h-80"
          />
        </div>

        {/* Right - Form */}
        <div className="md:w-1/2 p-8">
          <h2 className=" text-2xl md:text-3xl font-bold text-center mb-6 text-[#077F46]">
            Create an Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FormInput
              label="Name"
              name="name"
              placeholder="Your full name"
              register={register}
              errors={errors}
              validation={{ required: "Name is required" }}
            />

            <FormInput
              label="Email"
              name="email"
              type="email"
              placeholder="Your email address"
              register={register}
              errors={errors}
              validation={{ required: "Email is required" }}
            />

            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="Create a strong password"
              register={register}
              errors={errors}
              validation={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              }}
            />

            {/* File Upload */}
            <div className="mb-4">
              <label className="block mb-1 font-medium">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                {...register("image", {
                  required: "Image is required",
                })}
                className="file-input file-input-bordered w-full"
              />
              <p className="text-xs text-gray-500 mt-1">
                Recommended size: <strong>1:1 square (e.g., 300x300)</strong>
              </p>
            </div>

            <button
              type="submit"
              className="w-full text-md md:textbase bg-[#077F46] hover:bg-[#066e3e] text-white py-2 rounded-lg font-semibold mt-4"
            >
              Register
            </button>
          </form>

          <p className="text-center mt-4 text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login">
              <span className="text-[#077F46] cursor-pointer">Login</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
