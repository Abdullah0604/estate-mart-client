import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";

function MainLayout() {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="max-w-[1480px] min-h-[100vh] mx-auto ">
        <Outlet />
      </div>
      <div>{/* <Footer /> */}</div>
    </div>
  );
}
export default MainLayout;
