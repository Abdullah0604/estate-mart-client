import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home/Home";
import MainLayout from "../layouts/MainLayout";
import Register from "../pages/Authentication/Register/Register";
import Login from "../pages/Authentication/Login/Login";
import AllProperties from "../pages/AllProperties/AllProperties";
import PropertyDetails from "../pages/PropertyDetails/PropertyDetails";
// import MyProfile from "../pages/shared-components/MyProfile";
import UserDashboard from "../layouts/UserDashboard";
import AdminDashboard from "../layouts/AdminDashboard.jsx";
import AgentDashboard from "../layouts/AgentDashboard.jsx";
// import Profile from "../pages/shared-components/MyProfile";
import WishlistPage from "../pages/Dashboard/UserPages/WishlistPage/WishlistPage.jsx";
import PropertyBoughtPage from "../pages/Dashboard/UserPages/BoughtProperty/PropertyBoughtPage.jsx";
import MyReviewsPage from "../pages/Dashboard/UserPages/ReviewPage/MyReviewsPage.jsx";
import AddPropertyForm from "../pages/Dashboard/AgentPages/AddPropertyForm/AddPropertyForm.jsx";
import MyAddedProperties from "../pages/Dashboard/AgentPages/MyAddedProperties/MyAddedProperties.jsx";
import SoldProperties from "../pages/Dashboard/AgentPages/SoldProperties/SoldProperties.jsx";
import RequestedOffers from "../pages/Dashboard/AgentPages/RequestedOffers/RequestedOffers.jsx";
import ManageProperties from "../pages/Dashboard/AdminPages/ManageProperties/ManageProperties.jsx";
import ManageUsers from "../pages/Dashboard/AdminPages/ManageUsers/ManageUsers.jsx";
import ManageReviews from "../pages/Dashboard/AdminPages/ManageReviews/ManageReviews.jsx";
import UpdatePropertyForm from "../pages/Dashboard/AgentPages/MyAddedProperties/UpdatePropertyForm.jsx";
import MakeOfferForm from "../pages/Dashboard/UserPages/MakeOfferForm/MakeOfferForm.jsx";
import Payment from "../pages/Dashboard/UserPages/Payment/Payment.jsx";
import Profile from "../pages/shared-components/Profile.jsx";

const router = createBrowserRouter([
  // main layout
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "all-properties",
        Component: AllProperties,
      },
      {
        path: "property-details/:propertyId",
        Component: PropertyDetails,
      },

      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
    ],
  },
  //user dashboard layout
  {
    path: "user-dashboard",
    Component: UserDashboard,
    children: [
      {
        path: "profile",
        Component: Profile,
      },
      {
        path: "wishlist",
        Component: WishlistPage,
      },
      {
        path: "make-offer",
        Component: MakeOfferForm,
      },
      {
        path: "properties-bought",
        Component: PropertyBoughtPage,
      },
      {
        path: "all-reviews",
        Component: MyReviewsPage,
      },
      {
        path: "payment/:offeredPropertyId",
        Component: Payment,
      },
    ],
  },
  //agent dashboard layout
  {
    path: "agent-dashboard",
    Component: UserDashboard,
    children: [
      {
        path: "profile",
        Component: Profile,
      },
      {
        path: "add-property",
        Component: AddPropertyForm,
      },
      {
        path: "added-properties",
        Component: MyAddedProperties,
      },
      {
        path: "update-property/:propertyId",
        Component: UpdatePropertyForm,
      },
      {
        path: "sold-properties",
        Component: SoldProperties,
      },
      {
        path: "requested-properties",
        Component: RequestedOffers,
      },
    ],
  },
  //admin dashboard layout
  {
    path: "admin-dashboard",
    Component: UserDashboard,
    children: [
      {
        path: "profile",
        Component: Profile,
      },
      {
        path: "manage-properties",
        Component: ManageProperties,
      },
      {
        path: "manage-users",
        Component: ManageUsers,
      },
      {
        path: "manage-reviews",
        Component: ManageReviews,
      },
    ],
  },
]);

export default router;
