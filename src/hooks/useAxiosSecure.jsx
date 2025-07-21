import axios from "axios";
import { useNavigate } from "react-router";
import useAuth from "./useAuth";
import { useEffect } from "react";

const axiosSecure = axios.create({
  // baseURL: "https://estate-mart-server.vercel.app",
  baseURL: "http://localhost:5000",
});

function useAxiosSecure() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const requestInterceptor = axiosSecure.interceptors.request.use(
      (config) => {
        // Attach Authorization header
        if (user?.accessToken) {
          config.headers.Authorization = `Bearer ${user.accessToken}`;
        }

        // Inject email only if not already present in query
        if (user?.email && !config.params?.email) {
          config.params = {
            ...(config.params || {}),
            email: user.email,
          };
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosSecure.interceptors.response.use(
      (res) => res,
      (error) => {
        const status = error?.response?.status;

        if (status === 403) {
          navigate("/forbidden");
        } else if (status === 401) {
          logoutUser()
            .then(() => navigate("/login"))
            .catch((err) => console.log(err));
        }

        return Promise.reject(error);
      }
    );

    // Cleanup on unmount
    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [user, navigate, logoutUser]);

  return axiosSecure;
}

export default useAxiosSecure;
