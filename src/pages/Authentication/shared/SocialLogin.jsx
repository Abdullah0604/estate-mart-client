import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";
import GoogleIcon from "./GoogleIcon";
import { useLocation, useNavigate } from "react-router";
import { fbSocialError } from "../form-utils/firebaseErrors";
import useSaveDataToDB from "../../../hooks/useSaveData";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

function SocialLogin() {
  const { googleLogin, setLoading } = useAuth();

  const { mutate: saveUser } = useSaveDataToDB("/users");
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleLoginWithGoogle = () => {
    googleLogin()
      .then(async (result) => {
        // console.log(result);
        const user = result.user;

        const socialUserRes = await axiosSecure.get(
          `/user/social-login?email=${result.user.email}`
        );
        if (!socialUserRes.data) {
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
        }
        // console.log(socialUserRes);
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
        fbSocialError(error);
        setLoading(false);
      });
  };
  return (
    <div>
      <button
        onClick={handleLoginWithGoogle}
        className="btn rounded-lg  w-full text-white bg-gray-900  border-[#e5e5e5]"
      >
        <GoogleIcon />
        Login with Google
      </button>
    </div>
  );
}
export default SocialLogin;
