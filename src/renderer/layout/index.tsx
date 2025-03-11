import * as React from "react";
import {MemoryRouter} from "react-router-dom";
import Frame from "@renderer/layout/Frame";
import Theme from "@renderer/theme";
import Spinner from "@components/spinner";
import Router from "@renderer/routes";
import Navigation from "@components/layout/navigation";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {initSessionMonitoring} from "@redux/slices/authSlice";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import ErrorBoundary from "@components/errorBoundary";
import StatusBar from "@components/layout/statusBar";

const Dispenser = () => {
   const dispatch = useAppDispatch();
   const {user} = useAppSelector((state) => state.auth);

   React.useEffect(() => {
      // Start session monitoring when the app loads
      const cleanup = dispatch(initSessionMonitoring());

      // Clean up when component unmounts
      return () => {
         if (typeof cleanup === 'function') {
            cleanup();
         }
      };
   }, [dispatch]);

   return (
      <MemoryRouter> <Theme>
         <ErrorBoundary>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
               <Frame sysActStatus={!!user}/>
               <Navigation sysActStatus={!!user}/>
               <React.Suspense fallback={<Spinner/>}>
                  <Router/>
               </React.Suspense>
               <StatusBar/>
            </LocalizationProvider>
         </ErrorBoundary>
      </Theme>
      </MemoryRouter>
   );
};

export default Dispenser;
