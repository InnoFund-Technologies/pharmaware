import React from 'react';
import {ErrorBoundary as SentryErrorBoundary} from '@sentry/react';
import CrashPage from "@renderer/pages/crushpage";

interface ErrorBoundaryProps {
   children: React.ReactNode;
   fallbackRoute?: string;
   errorTitle?: string;
}

const ErrorBoundary: React.FC<ErrorBoundaryProps> = (
   {
      children,
      fallbackRoute = '/',
      errorTitle = 'Something went wrong',
   }) => {
   return (
      <SentryErrorBoundary
         fallback={({error, resetError}) => {
            // Convert unknown to Error
            const errorObject = error instanceof Error
               ? error
               : new Error(String(error || 'Unknown error'));
            return (
               <CrashPage
                  error={errorObject}
                  title={errorTitle}
                  actionText="Go Home"
                  actionRoute={fallbackRoute}
                  onActionClick={resetError}
               />
            )
         }}
      >
         {children}
      </SentryErrorBoundary>
   );
};

export default ErrorBoundary;