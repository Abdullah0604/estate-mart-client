import { useForm } from "react-hook-form";
import Lottie from "lottie-react";
import loginAnimation from "../../../assets/lotties/auth.json";
import { toast } from "react-toastify";
import FormInput from "../shared/FormInput";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../shared/SocialLogin";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
import { fbLoginError } from "../form-utils/firebaseErrors";

const Login = () => {
  const { setUser, setLoading, loginUser } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const { email, password } = data;

    if (!email || !password) {
      toast.error("Email and password are required");
      return;
    }

    //login flow
    loginUser(email, password)
      .then((result) => {
        setUser({ ...result.user });
        setLoading(false);
        if (result.user) {
          Swal.fire({
            title: "Good to see you again!",
            text: "You have logged in successfully!",
            icon: "success",
          });
        }
        navigate(`${state ? state : "/"}`);
      })
      .catch((error) => {
        // console.log(error.message);
        fbLoginError(error);
        setLoading(false);
      });
    // console.log("Logging in with:", data);
    toast.success("Login successful (demo)");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 pt-24">
      <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row w-full max-w-5xl overflow-hidden">
        {/* Left - Lottie */}
        <div className="md:w-1/2 p-6 flex items-center justify-center bg-green-50">
          <Lottie animationData={loginAnimation} loop className="w-80 h-80" />
        </div>

        {/* Right - Form */}
        <div className="md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-[#077F46]">
            Welcome Back
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FormInput
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              register={register}
              errors={errors}
              validation={{ required: "Email is required" }}
            />

            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              register={register}
              errors={errors}
              validation={{ required: "Password is required" }}
            />

            <button
              type="submit"
              className="w-full bg-[#077F46] hover:bg-[#066e3e] text-white py-2 rounded-lg font-semibold mt-4"
            >
              Login
            </button>
          </form>

          <p className="text-center mt-4 text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register">
              <span className="text-[#077F46] cursor-pointer">Register</span>
            </Link>
          </p>
          <div className="divider">OR</div>
          <SocialLogin />
        </div>
      </div>
    </div>
  );
};

export default Login;
