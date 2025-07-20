import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosSecure from "./useAxiosSecure";
import Loader from "../components/Loader/Loader";

const useUserRole = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const {
    data: roleData,
    isLoading: roleLoading,
    error,
  } = useQuery({
    queryKey: ["user-role", user?.email],
    enabled: !!user?.email && !authLoading,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user?email=${user.email}`);
      return res.data; // expects { role: "admin" }
    },
  });

  console.log(roleData);
  return {
    role: roleData?.role || null,
    isLoading: roleLoading || authLoading,
    isError: !!error,
    error,
  };
};

export default useUserRole;
