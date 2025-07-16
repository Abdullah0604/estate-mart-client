import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { ToastContainer } from "react-toastify";
import useAuth from "../hooks/useAuth";
import Loader from "../components/Loader/Loader";

function MainLayout() {
  const { loading } = useAuth();
  if (loading) return <Loader />;
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="max-w-[1480px] mx-auto  min-h-[100vh]   ">
        <ToastContainer position="top-center" />
        <Outlet />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
export default MainLayout;
