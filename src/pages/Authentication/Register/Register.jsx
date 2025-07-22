import { useForm } from "react-hook-form";
import FormInput from "../shared/FormInput.jsx";
import Lottie from "lottie-react";
import registerAnimation from "../../../assets/lotties/auth.json";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import validatePassword from "../form-utils/validatePassword.js";
import axios from "axios";
import useAuth from "../../../hooks/useAuth.jsx";
import SocialLogin from "../shared/SocialLogin.jsx";
import Swal from "sweetalert2";
import { fbRegisterError } from "../form-utils/firebaseErrors.js";
import useSaveDataToDB from "../../../hooks/useSaveData.jsx";
import { useState } from "react";
import Loader from "../../../components/Loader/Loader.jsx";

const Register = () => {
  const [imageUploading, setImageUploading] = useState(false);

  const { setUser, createUser, updateUserProfile, setLoading } = useAuth();
  const { mutate: saveUser } = useSaveDataToDB("/users");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const password = data.password;
    const image = data.image[0];
    // Validate password
    const isValidPassword = validatePassword(password);
    if (!isValidPassword) return;

    if (!data.image[0]) {
      toast.error("Profile image is required.");
      return;
    }

    const imageData = new FormData();
    imageData.append("file", image);
    imageData.append("upload_preset", "first_upload_image_cloudinary");
    imageData.append("cloud_name", import.meta.env.VITE_cloudinary_key);
    setImageUploading(true);
    try {
      const cloudinaryRes = await axios.post(
        ` https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_cloudinary_key
        }/image/upload`,
        imageData
      );

      setImageUploading(false);
      createUser(data?.email, data?.password)
        .then((result) => {
          updateUserProfile(data?.name, cloudinaryRes?.data?.url).then(() => {
            const user = result.user;
            setUser({
              ...result.user,
              displayName: data?.name,
              photoURL: cloudinaryRes?.data?.url,
            });

            // save user info in database
            const userInfo = {
              uid: user?.uid,
              name: user?.displayName,
              email: user?.email,
              image: user?.photoURL,
              role: "user",
              isVerified: false,
              isFraud: false,
              createdAt: new Date(
                Number(user?.metadata?.createdAt)
              ).toISOString(),
              last_loggedAt: new Date(
                Number(user?.metadata?.lastLoginAt)
              ).toISOString(),
            };

            saveUser(userInfo);
            // console.log(result.user);
            setLoading(false);
            if (result.user) {
              Swal.fire({
                title: "Welcome To Estate Mart!",
                text: "Your account has been created!",
                icon: "success",
              });
            }
          });
          // console.log(cloudinaryRes.data?.url);
          navigate("/");
        })
        .catch((error) => {
          // console.log(error.message);
          fbRegisterError(error);
          setLoading(false);
        });
    } catch (error) {
      setImageUploading(false); // stop spinner if error
      toast.error("Image upload failed. Please try again.");
      return;
    }

    // console.log("Form data:", data);
    // console.log("Form image:", data.image[0]);
    // toast.success("Registration successful (demo)");
  };
  if (imageUploading) return <Loader />;
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-24 my-16">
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
          <div className="divider">OR</div>
          <SocialLogin />
        </div>
      </div>
    </div>
  );
};

export default Register;
