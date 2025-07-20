import { useState } from "react";
import { FaAngleDown, FaBars, FaBell } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router";
import { CiLogout } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import {
  FaHome,
  FaBuilding,
  FaTachometerAlt,
  FaUserPlus,
  FaSignInAlt,
} from "react-icons/fa";
import Logo from "../Logo/Logo";
import useAuth from "../../hooks/useAuth";
import useUserRole from "../../hooks/useUserRole";
import Loader from "../Loader/Loader";

function Navbar() {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();
  const { role, isLoading } = useUserRole();

  if (user && isLoading) return <Loader />;

  console.log(role);
  const handleCloseMenu = () => {
    setIsOpenMenu(false);
  };
  const links = (
    <>
      <li onClick={handleCloseMenu} className="font-medium">
        <NavLink
          to="/"
          className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md"
        >
          <FaHome /> Home
        </NavLink>
      </li>
      <li onClick={handleCloseMenu} className="font-medium">
        <NavLink
          to="/all-properties"
          className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md"
        >
          <FaBuilding /> All Properties
        </NavLink>
      </li>

      {user && role === "user" && (
        <li onClick={handleCloseMenu} className="font-medium">
          <NavLink
            to="/user-dashboard"
            className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md"
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>
        </li>
      )}
      {user && role === "agent" && (
        <li onClick={handleCloseMenu} className="font-medium">
          <NavLink
            to="/agent-dashboard"
            className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md"
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>
        </li>
      )}
      {user && role === "admin" && (
        <li onClick={handleCloseMenu} className="font-medium">
          <NavLink
            to="/admin-dashboard"
            className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md"
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>
        </li>
      )}

      {!user && (
        <>
          <li onClick={handleCloseMenu}>
            <NavLink
              to="/register"
              className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md lg:py-1.5 font-medium lg:border-2 lg:border-green-700 lg:rounded-md"
            >
              <FaUserPlus /> Register
            </NavLink>
          </li>
          <li className="login" onClick={handleCloseMenu}>
            <NavLink
              to="/login"
              className="flex items-center gap-2 px-3 py-2 lg:text-base text-sm md:text-md font-medium lg:px-6 lg:py-2 lg:rounded-lg lg:text-slate-100 lg:bg-primaryColor"
            >
              <FaSignInAlt /> Login
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  const handleLogOut = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <div className="bg-white/80 dark:bg-gray-950/80 px-4 fixed top-0 z-100 w-full">
      <div className="max-w-[1480px]  mx-auto   min-[500px]:px-6 xl:px-0 flex w-full justify-between items-center py-5  ">
        <div>
          <Logo />
        </div>

        {/* navbar end */}
        <div className="end-navlink flex items-center gap-3">
          {/* for desktop and user has or not */}
          <div className="hidden lg:flex xl:items-center">
            <ul className=" flex gap-5 ">{links}</ul>
          </div>

          {user ? (
            <div className="flex items-center gap-8">
              <div
                role="button"
                onClick={() => setIsOpenMenu(!isOpenMenu)}
                className="flex items-center gap-2 relative cursor-pointer"
              >
                <img
                  className="w-12 h-12 object-cover rounded-full"
                  src={user && user.photoURL}
                />
                <FaAngleDown size={20} className="text-emerald-500" />
                {isOpenMenu && (
                  <div className="w-48 absolute bg-base-300/90 dark:bg-slate-300/10 z-50 shadow-2xl rounded-lg top-14 right-2 pt-5  space-y-4">
                    <ul className="xl:hidden space-y-2 px-2">{links}</ul>

                    <div>
                      <span className=" w-full text-left  py-1 px-4 text-sm md:text-base ">
                        {user.displayName}
                      </span>
                      <button
                        onClick={handleLogOut}
                        className="bg-primaryColor w-full text-left shadow py-2 flex items-center  gap-2 px-6 sm:px-6 text-slate-100 rounded-b-lg"
                      >
                        logout{" "}
                        <span className="font-bold">
                          <CiLogout size={18} className="stroke-1" />
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className=" flex items-center gap-x-3 md:gap-x-8 ">
              {/* for mobile and tablet */}
              <div className="relative lg:hidden  ">
                {isOpenMenu ? (
                  <button onClick={() => setIsOpenMenu(false)}>
                    <RxCross1 size={30} className="pt-2 cursor-pointer" />
                  </button>
                ) : (
                  <button onClick={() => setIsOpenMenu(true)}>
                    <FaBars size={30} className="pt-2 cursor-pointer" />
                  </button>
                )}
                {isOpenMenu && (
                  <div className="w-48 absolute bg-base-300/90 dark:bg-slate-300/10 z-50 shadow-2xl rounded-lg top-8 right-3 pt-5  space-y-4">
                    <ul className="xl:hidden w-full space-y-2 py-4 ">
                      {links}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
