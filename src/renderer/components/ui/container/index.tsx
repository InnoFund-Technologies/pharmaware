import React from 'react';
import MuiContainer, {ContainerProps} from '@mui/material/Container';
import CrashPage from "@renderer/pages/crushpage";


// Enhanced Container component that handles errors
interface Props extends ContainerProps {
   error?: any;
   errorTitle?: string;
   errorMessage?: string;
   showErrorDetails?: boolean;
   errorCode?: string | number;
}

export default function Container(
   {
      error,
      errorTitle,
      errorMessage,
      showErrorDetails,
      errorCode,
      children,
      ...props
   }: Props) {
   // If there's an error, show the error page
   if (error) {
      return (
         <CrashPage
            error={error}
            title={errorTitle}
            message={errorMessage}
            showDetails={showErrorDetails}
            errorCode={errorCode}
            {...props}
         />
      );
   }

   // Otherwise, render the normal container with children
   return <MuiContainer {...props}>{children}</MuiContainer>;
}
