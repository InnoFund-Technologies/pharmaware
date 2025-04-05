import * as React from "react";
import {useRoutes} from "react-router-dom";
import Login from "@renderer/auth/login";
import RequireAuth from "@renderer/auth/requireAuth";

const Main = React.lazy(() => import("@src/renderer/pages/dashboard"));
const Patients = React.lazy(() => import("@renderer/pages/patients"));
const Drugs = React.lazy(() => import("@renderer/pages/drugs"));
const MedicalDashboard = React.lazy(() => import("@renderer/pages/patients/view"));
const Quotation = React.lazy(() => import("@renderer/pages/quotation"));
const PointOfSale = React.lazy(() => import("@renderer/pages/pointOfSale"));
const NotFount = React.lazy(() => import("@renderer/pages/not-found"));
const NewPrescription = React.lazy(() => import("@renderer/pages/prescription/newPrescription"));

const Router = () =>
   useRoutes([
      {
         path: "/",
         index: true,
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
      }, {
         path: "/dispensing/patients/:patientId",
         element: (
            <RequireAuth>
               <MedicalDashboard/>
            </RequireAuth>
         ),
      },
      {
         path: "/dispensing/quotation",
         element: (
            <Quotation/>
         ),
      },
      {
         path: "/dispensing/new-prescription",
         element: (
            <RequireAuth>
               <NewPrescription/>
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
