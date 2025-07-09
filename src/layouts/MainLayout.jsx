import { Outlet } from "react-router";

function MainLayout() {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="max-w-[1480px] mx-auto">
        <Outlet />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
export default MainLayout;
