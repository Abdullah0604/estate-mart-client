import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";
import useUserRole from "../hooks/useUserRole";
import Loader from "../components/Loader/Loader";

function UserRoute({ children }) {
  const { loading, user } = useAuth();
  const { role, isLoading: roleLoading } = useUserRole();
  if (loading || roleLoading) {
    return <Loader />;
  }

  if (!user || role !== "user") {
    return <Navigate to="/forbidden" />;
  }

  return children;
}
export default UserRoute;
