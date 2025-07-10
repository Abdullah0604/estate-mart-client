import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";
import GoogleIcon from "./GoogleIcon";
import { useLocation, useNavigate } from "react-router";
import { fbSocialError } from "../form-utils/firebaseErrors";

function SocialLogin() {
  const { googleLogin, setLoading } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleLoginWithGoogle = () => {
    googleLogin()
      .then((result) => {
        console.log(result);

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
