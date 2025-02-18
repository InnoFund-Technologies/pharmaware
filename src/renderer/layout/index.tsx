import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import AppFrame from "./Frame";
import Theme from "@renderer/theme/";
import CrashPage from "@renderer/pages/crushpage";
import { ErrorBoundary } from "@sentry/react";
import Spinner from "@renderer/components/Spinner";
import AuthProvider from "@renderer/auth/AuthProvider";
import Router from "@renderer/router";
import Navigation from "@renderer/components/layout/Navigation";

const Dispenser = () => {
  const activation = false;

  return (
    <MemoryRouter>
      <ErrorBoundary fallback={<CrashPage />}>
        <AuthProvider>
          <Theme>
            <AppFrame sysActStatus={activation} />
            <Navigation sysActStatus={activation} />
            <React.Suspense fallback={<Spinner />}>
              <Router />
            </React.Suspense>
          </Theme>
        </AuthProvider>
      </ErrorBoundary>
    </MemoryRouter>
  );
};

export default Dispenser;
