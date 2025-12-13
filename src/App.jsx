import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { OverviewPage } from "./pages/OverviewPage";
import { ProductsPage } from "./pages/ProductsPage";
import { UsersPage } from "./pages/UsersPage";
import { SalesPage } from "./pages/SalesPage";
import { OrdersPage } from "./pages/OrdersPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AppLayout } from "./components/layout/AppLayout";

export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <OverviewPage />,
        },
        {
          path: "/products",
          element: <ProductsPage />,
        },
        {
          path: "/users",
          element: <UsersPage />,
        },
        {
          path: "/sales",
          element: <SalesPage />,
        },
        {
          path: "/orders",
          element: <OrdersPage />,
        },
        {
          path: "/analytics",
          element: <AnalyticsPage />,
        },
        {
          path: "/settings",
          element: <SettingsPage />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};
