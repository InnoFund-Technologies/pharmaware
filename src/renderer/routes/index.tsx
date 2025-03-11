import * as React from "react";
import {useRoutes} from "react-router-dom";
import Login from "@renderer/auth/login";
import RequireAuth from "@renderer/auth/requireAuth";

const Main = React.lazy(() => import("@src/renderer/pages/dashboard"));
const Patients = React.lazy(() => import("@renderer/pages/patients"));
const Drugs = React.lazy(() => import("@renderer/pages/drugs"));
const PointOfSale = React.lazy(() => import("@renderer/pages/pointOfSale"));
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

      {
         path: "/inventory/drugs",
         element: (
            <RequireAuth>
               <Drugs/>
            </RequireAuth>
         ),
      },


      {
         path: "/transactions/point-of-sale",
         element: (
            <RequireAuth>
               <PointOfSale/>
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
