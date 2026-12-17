import * as React from "react";
import { useEffect, useRef } from "react";
import { MemoryRouter } from "react-router-dom";
import Frame from "@renderer/layout/Frame";
import Theme from "@renderer/theme";
import Spinner from "@components/spinner";
import Router from "@renderer/routes";
import Navigation from "@components/layout/navigation";
import { useAppDispatch, useAppSelector } from "@lib/redux-hooks";
import { initSessionMonitoring } from "@redux/slices/authSlice";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import ErrorBoundary from "@components/errorBoundary";
import StatusBar from "@components/layout/statusBar";
import { SnackbarProvider } from "@components/ui/snackbar";

const Dispenser = () => {
   // Initialize renderCount with useRef to persist across renders
   const renderCount = useRef(0);

   // Increment renderCount on every render
   renderCount.current++;

   const { user } = useAppSelector((state) => state.auth);

   const dispatch = useAppDispatch();

   // Watches for inactivity for as long as the app is open
   useEffect(() => dispatch(initSessionMonitoring()), [dispatch]);

   // Log renderCount (optional: you can conditionally log or use useEffect)
   console.log("renderCount", renderCount.current);

   return (
      <MemoryRouter>
         <Theme>
            <ErrorBoundary>
               <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <Frame sysActStatus={!!user} />
                  <Navigation sysActStatus={!!user} />
                  <React.Suspense fallback={<Spinner />}>
                     <Router />
                  </React.Suspense>
                  <SnackbarProvider />
                  <StatusBar authenticated={!!user} />
               </LocalizationProvider>
            </ErrorBoundary>
         </Theme>
      </MemoryRouter>
   );
};

export default Dispenser;