window.global = window;
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { RootLayout } from "./layout/RootLayout";
import Dashboard from "./app/dashboard/Dashboard";
import MerchantOnboardPayout from "./app/payout/merchant/onboard/page";
import MerchantViewPayout from "./app/payout/merchant/view/page";
import MerchantOnboardPayin from "./app/payin/merchant/onboard/page";
import MerchantViewPayin from "./app/payin/merchant/view/page";
import EncryptionCheckPayin from "./app/encryptioncheck/payin/page";
import ViewTxnPayinAll from "./app/payin/view/page";
import ViewTxnPayoutAll from "./app/payout/view/page";
import ViewTxnPayout from "./app/payout/view/[mid]/page";
import ViewTxnPayin from "./app/payin/view/[mid]/page";

// import Page from "./app/dashboard/page";

const route = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "encryptioncheck",
        element: <Outlet />,
        children: [
          {
            path: "payin",
            element: <EncryptionCheckPayin/>,
          },
        ],
      },
      {
        path: "dashboard",
        element: <Outlet />,
        children: [
          {
            path: "",
            element: <Dashboard />,
          },
        ],
      },
      {
        path: "payout",
        element: <Outlet />,
        children: [
          {
            path: "merchant/onboard",
            element:  <MerchantOnboardPayout/>, // Matches navMain's "Department Admins"
          },
          {
            path: "merchant/view",
            element: <MerchantViewPayout/>, // Matches navMain's "Manage Slab"
          },
          {
            path: "view",
            element: <ViewTxnPayoutAll />, // Matches navMain's "Department Users"
          },
          {
            path: "view/:mid",
            element: <ViewTxnPayout />, // Matches navMain's "Department Users"
          },
        ],
      },
      {
        path: "payin",
        element: <Outlet />,
        children: [
          {
            path: "merchant/onboard",
            element: <MerchantOnboardPayin/>, // Matches navMain's "Department Admins"
          },
          {
            path: "merchant/view",
            element: <MerchantViewPayin/>, // Matches navMain's "Manage Slab"
          },
          {
            path: "view",
            element: <ViewTxnPayinAll/>, // Matches navMain's "Department Users"
          },
          {
            path: "view/:mid",
            element: <ViewTxnPayin/>, // Matches navMain's "Department Users"
          },
        ],
      },
    ],
  },
  // {
  //   path:"/login",
  //   element:<Login/>
  // }
]);

export default function App() {
  return (
    <div>
      <RouterProvider router={route} />
    </div>
  );
}
