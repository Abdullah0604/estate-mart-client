import Home from "../pages/Home/Home/Home.jsx";
import MainLayout from "../layouts/MainLayout.jsx";
import Register from "../pages/Authentication/Register/Register.jsx";
import Login from "../pages/Authentication/Login/Login.jsx";
import AllProperties from "../pages/AllProperties/AllProperties.jsx";
import PropertyDetails from "../pages/PropertyDetails/PropertyDetails.jsx";
import UserDashboard from "../layouts/UserDashboard.jsx";
import AdminDashboard from "../layouts/AdminDashboard.jsx";
import AgentDashboard from "../layouts/AgentDashboard.jsx";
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
import PrivateRoute from "../routes/PrivateRoute.jsx";
import UserRoute from "../routes/UserRoute.jsx";
import AgentRoute from "../routes/AgentRoute.jsx";
import AdminRoute from "../routes/AdminRoute.jsx";

export {
  Home,
  MainLayout,
  Register,
  Login,
  AllProperties,
  PropertyDetails,
  UserDashboard,
  AdminDashboard,
  AgentDashboard,
  WishlistPage,
  PropertyBoughtPage,
  MyReviewsPage,
  AddPropertyForm,
  MyAddedProperties,
  SoldProperties,
  RequestedOffers,
  ManageProperties,
  ManageUsers,
  ManageReviews,
  UpdatePropertyForm,
  MakeOfferForm,
  Payment,
  Profile,
  PrivateRoute,
  UserRoute,
  AgentRoute,
  AdminRoute,
};
