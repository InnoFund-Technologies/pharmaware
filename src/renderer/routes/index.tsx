import * as React from "react";
import {useRoutes} from "react-router-dom";
import Login from "@renderer/auth/login";
import RequireAuth from "@renderer/auth/requireAuth";

const Main = React.lazy(() => import("@renderer/pages/main"));
const Patients = React.lazy(() => import("@renderer/pages/patients"));
const NotFount = React.lazy(() => import("@renderer/pages/not-found"));

const Router = () =>
  useRoutes([
    {
      path: "/",
      element: (
        <RequireAuth>
          <Main/>
        </RequireAuth>
      ),
    },
    {
      path: "/dispensing/patients",
      element: (
        <RequireAuth>
          <Patients/>
        </RequireAuth>
      ),
    },
    {path: "/login", element: <Login/>},
    {
      path: "*",
      element: <NotFount/>,
    },
  ]);

export default Router;
