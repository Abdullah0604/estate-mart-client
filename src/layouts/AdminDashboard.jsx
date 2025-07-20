import { NavLink, Outlet } from "react-router";
import { FaUserCircle } from "react-icons/fa";
import { MdCampaign } from "react-icons/md";
import { MdOutlinePeopleAlt, MdReviews } from "react-icons/md";
import { RiBuilding4Line } from "react-icons/ri";
import Logo from "../components/Logo/Logo";
import { ToastContainer } from "react-toastify";
import useAuth from "../hooks/useAuth";
import Loader from "../components/Loader/Loader";

function UserDashboard() {
  const { loading } = useAuth();
  if (loading) return <Loader />;
  return (
    <div className="max-w-[1480px] mx-auto">
      <div className="drawer  lg:drawer-open ">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content flex flex-col">
          {/* Navbar */}
          <div className="navbar px-0 bg-base-300 w-full lg:hidden">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="my-drawer-2"
                aria-label="open sidebar"
                className="btn btn-square px-0 btn-ghost"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block h-6 w-6 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            <div className=" flex-1 ">Dashboard</div>
          </div>
          {/* Page content here */}
          <ToastContainer />
          <div className="px-4">
            <Outlet />
          </div>
        </div>

        <div className="drawer-side  ">
          <label
            htmlFor="my-drawer-2"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <ul className="menu dashboard-links bg-slate-200 max-w-[280px] text-base-content min-h-full w-80 p-4">
            {/* Sidebar content here */}
            <Logo />

            <li className="text-base font-semibold border-b-2 border-gray-300/70 mt-5">
              <NavLink
                to="/admin-dashboard/profile"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaUserCircle size={20} />
                </span>
                My Profile
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/admin-dashboard/manage-properties"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <RiBuilding4Line size={20} />
                </span>
                Manage Properties
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/admin-dashboard/manage-users"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <MdOutlinePeopleAlt size={20} />
                </span>
                Manage Users
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/admin-dashboard/manage-reviews"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <MdReviews size={20} />
                </span>
                Manage Reviews
              </NavLink>
            </li>
            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/admin-dashboard/advertise-property"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <MdCampaign size={20} />
                </span>
                Advertise Property
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
export default UserDashboard;
