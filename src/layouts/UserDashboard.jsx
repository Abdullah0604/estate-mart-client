import { NavLink, Outlet } from "react-router";
import {
  FaUserCircle,
  FaHeart,
  FaHome,
  FaStar,
  FaPlus,
  FaList,
  FaDollarSign,
  FaEnvelopeOpenText,
} from "react-icons/fa";
import {
  MdManageAccounts,
  MdOutlinePeopleAlt,
  MdReviews,
} from "react-icons/md";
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
                to="/user-dashboard/profile"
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
                to="/user-dashboard/wishlist"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaHeart size={20} />
                </span>
                Wishlist
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/user-dashboard/properties-bought"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaHome size={20} />
                </span>
                Bought Properties
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/user-dashboard/all-reviews"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaStar size={20} />
                </span>
                All Reviews
              </NavLink>
            </li>

            {/* agent links */}
            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/agent-dashboard/add-property"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaPlus size={20} />
                </span>
                Add Property
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/agent-dashboard/added-properties"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaList size={20} />
                </span>
                Added Properties
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/agent-dashboard/sold-properties"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaDollarSign size={20} />
                </span>
                Sold Properties
              </NavLink>
            </li>

            <li className="text-base font-semibold border-b-2 border-gray-300/70">
              <NavLink
                to="/agent-dashboard/requested-properties"
                className="flex items-center gap-3"
              >
                <span className="bg-green-700 text-white rounded-full p-2">
                  <FaEnvelopeOpenText size={20} />
                </span>
                Requested Properties
              </NavLink>
            </li>

            {/* admin pages */}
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
          </ul>
        </div>
      </div>
    </div>
  );
}
export default UserDashboard;
