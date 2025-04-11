import * as React from "react";
import {MemoryRouter} from "react-router-dom";
import Frame from "@renderer/layout/Frame";
import Theme from "@renderer/theme";
import Spinner from "@components/spinner";
import Router from "@renderer/routes";
import Navigation from "@components/layout/navigation";
import {useAppSelector} from "@lib/redux-hooks";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import ErrorBoundary from "@components/errorBoundary";
import StatusBar from "@components/layout/statusBar";
import {SnackbarProvider} from "@components/ui/Snackbar";

const Dispenser = () => {
   const {user} = useAppSelector((state) => state.auth);

   return (
      <MemoryRouter>
         <Theme>
            <ErrorBoundary>
               <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <Frame sysActStatus={!!user}/>
                  <Navigation sysActStatus={!!user}/>
                  <React.Suspense fallback={<Spinner/>}>
                     <Router/>
                  </React.Suspense>
                  <SnackbarProvider/>
                  <StatusBar authenticated={!!user}/>
               </LocalizationProvider>
            </ErrorBoundary>
         </Theme>
      </MemoryRouter>
   );
};

export default Dispenser;
