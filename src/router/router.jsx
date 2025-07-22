import { createBrowserRouter } from "react-router";
import {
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
} from "./ImportedPages";
import NotFound from "../pages/NotFound/NotFound";
import AdvertiseProperties from "../pages/Dashboard/AdminPages/AdvertiseProperties/AdvertiseProperties";
import Forbidden from "../pages/Forbidden/Forbidden";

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
        element: (
          <PrivateRoute>
            <AllProperties />
          </PrivateRoute>
        ),
      },
      {
        path: "property-details/:propertyId",
        element: (
          <PrivateRoute>
            <PropertyDetails />
          </PrivateRoute>
        ),
      },

      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "/*",
        Component: NotFound,
      },
      {
        path: "not-found",
        Component: NotFound,
      },
      {
        path: "/forbidden",
        Component: Forbidden,
      },
    ],
  },
  //user dashboard layout
  {
    path: "user-dashboard",
    element: (
      <UserRoute>
        <UserDashboard />
      </UserRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <UserRoute>
            <Profile />
          </UserRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <UserRoute>
            <Profile />
          </UserRoute>
        ),
      },
      {
        path: "wishlist",
        element: (
          <UserRoute>
            <WishlistPage />
          </UserRoute>
        ),
      },
      {
        path: "make-offer",
        element: (
          <UserRoute>
            <MakeOfferForm />
          </UserRoute>
        ),
      },
      {
        path: "properties-bought",
        element: (
          <UserRoute>
            <PropertyBoughtPage />
          </UserRoute>
        ),
      },
      {
        path: "all-reviews",
        element: (
          <UserRoute>
            <MyReviewsPage />
          </UserRoute>
        ),
      },
      {
        path: "payment/:offeredPropertyId",
        element: (
          <UserRoute>
            <Payment />
          </UserRoute>
        ),
      },
    ],
  },
  //agent dashboard layout
  {
    path: "agent-dashboard",
    element: (
      <AgentRoute>
        <AgentDashboard />
      </AgentRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <AgentRoute>
            <Profile />
          </AgentRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <AgentRoute>
            <Profile />
          </AgentRoute>
        ),
      },
      {
        path: "add-property",
        element: (
          <AgentRoute>
            <AddPropertyForm />
          </AgentRoute>
        ),
      },
      {
        path: "added-properties",
        element: (
          <AgentRoute>
            <MyAddedProperties />
          </AgentRoute>
        ),
      },
      {
        path: "update-property/:propertyId",
        element: (
          <AgentRoute>
            <UpdatePropertyForm />
          </AgentRoute>
        ),
      },
      {
        path: "sold-properties",
        element: (
          <AgentRoute>
            <SoldProperties />
          </AgentRoute>
        ),
      },
      {
        path: "requested-properties",
        element: (
          <AgentRoute>
            <RequestedOffers />
          </AgentRoute>
        ),
      },
    ],
  },
  //admin dashboard layout
  {
    path: "admin-dashboard",
    element: (
      <AdminRoute>
        <AdminDashboard />
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <AdminRoute>
            <Profile />
          </AdminRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <AdminRoute>
            <Profile />
          </AdminRoute>
        ),
      },
      {
        path: "manage-properties",
        element: (
          <AdminRoute>
            <ManageProperties />
          </AdminRoute>
        ),
      },
      {
        path: "manage-users",
        element: (
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        ),
      },
      {
        path: "manage-reviews",
        element: (
          <AdminRoute>
            <ManageReviews />
          </AdminRoute>
        ),
      },
      {
        path: "advertise-property",
        element: (
          <AdminRoute>
            <AdvertiseProperties />
          </AdminRoute>
        ),
      },
    ],
  },
]);

export default router;
