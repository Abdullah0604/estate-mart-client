import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { ToastContainer } from "react-toastify";

function MainLayout() {
  return (
    <div>
      <ToastContainer position="top-center" />
      <div>
        <Navbar />
      </div>
      <div className="max-w-[1480px]  min-h-[100vh] mx-auto pt-28 ">
        <Outlet />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
export default MainLayout;
