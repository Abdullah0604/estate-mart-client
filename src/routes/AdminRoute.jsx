import { Navigate } from "react-router";
import useAuth from "../hooks/useAuth";
import useUserRole from "../hooks/useUserRole";
import Loader from "../components/Loader/Loader";

function AdminRoute({ children }) {
  const { loading, user } = useAuth();
  const { role, isLoading: roleLoading } = useUserRole();
  if (loading || roleLoading) {
    return <Loader />;
  }

  if (!user || role !== "admin") {
    return <Navigate to="/forbidden" />;
  }

  return children;
}
export default AdminRoute;
