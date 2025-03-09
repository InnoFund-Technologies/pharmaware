import * as React from "react";
import {MemoryRouter} from "react-router-dom";
import Frame from "@renderer/layout/Frame";
import Theme from "@renderer/theme";
import CrashPage from "@renderer/pages/crushpage";
import {ErrorBoundary} from "@sentry/react";
import Spinner from "@components/spinner";
import Router from "@renderer/routes";
import Navigation from "@components/layout/navigation";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {initSessionMonitoring} from "@redux/slices/authSlice";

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
      <MemoryRouter>
         <ErrorBoundary fallback={<CrashPage/>}>
            <Theme>
               <Frame sysActStatus={!!user}/>
               <Navigation sysActStatus={!!user}/>
               <React.Suspense fallback={<Spinner/>}>
                  <Router/>
               </React.Suspense>
            </Theme>
         </ErrorBoundary>
      </MemoryRouter>
   );
};

export default Dispenser;
