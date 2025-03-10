import React from "react";
import {alpha, Box, Button, Paper, SvgIcon, Typography, useTheme} from "@mui/material";
import {useNavigate} from "react-router-dom";
import MuiContainer from "@mui/material/Container";

// Error page props extending the Container props
interface ErrorPageProps {
   error?: Error;
   title?: string;
   message?: string;
   showDetails?: boolean;
   errorCode?: string | number;
   actionText?: string;
   actionRoute?: string;
   onActionClick?: () => void;
}

// Error icon component
const ErrorIcon = () => (
   <SvgIcon
      color="error"
      sx={{
         mb: 2,
         opacity: 0.8,
         width: 80,
         height: 80
      }} viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
   </SvgIcon>
);

const CrashPage = (
   {
      error,
      title = "Something went wrong",
      message = "Sorry, we encountered an unexpected error.",
      showDetails = process.env.NODE_ENV === 'development',
      errorCode = "500",
      actionText = "Go back",
      actionRoute = "/",
      onActionClick,
      ...containerProps
   }: ErrorPageProps) => {
   const theme = useTheme();
   const navigate = useNavigate();

   const isDarkMode = theme.palette.mode === 'dark';

   const handleAction = () => {
      if (onActionClick) {
         onActionClick();
      } else if (actionRoute) {
         navigate(actionRoute);
      }
   };

   // Get the error message to display
   const errorMessage = error?.message || message;
   const errorStack = error?.stack;

   return (
      <MuiContainer {...containerProps} maxWidth="md" sx={{
         display: 'flex',
         flexDirection: 'column',
         alignItems: 'center',
         justifyContent: 'center',
         overflowY: 'hidden',
         px: 2,
      }}>
         <Paper
            elevation={isDarkMode ? 4 : 2}
            sx={{
               p: 4,
               borderRadius: 2,
               width: '100%',
               maxWidth: 620,
               textAlign: 'center',
               backgroundColor: isDarkMode
                  ? alpha(theme.palette.background.paper, 0.8)
                  : theme.palette.background.paper,
               backdropFilter: 'blur(8px)',
               border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            }}
         >
            <Box
               sx={{
                  mb: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
               }}
            >
               <ErrorIcon/>

               <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                  {title}
               </Typography>

               <Box
                  sx={{
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                     mb: 3,
                  }}
               >
                  {errorCode && (
                     <Typography
                        variant="h5"
                        component="span"
                        sx={{
                           px: 2,
                           py: 0.5,
                           borderRadius: 1,
                           backgroundColor: alpha(theme.palette.error.main, 0.1),
                           color: theme.palette.error.main,
                           fontFamily: 'monospace',
                           fontWeight: 'bold',
                        }}
                     >
                        {errorCode}
                     </Typography>
                  )}
               </Box>

               <Typography variant="body1" color="textSecondary">
                  {errorMessage}
               </Typography>
            </Box>

            {showDetails && errorStack && (
               <Box
                  sx={{
                     my: 3,
                     p: 2,
                     borderRadius: 1,
                     backgroundColor: isDarkMode
                        ? alpha(theme.palette.grey[900], 0.6)
                        : alpha(theme.palette.grey[100], 0.6),
                     textAlign: 'left',
                     overflow: 'auto',
                     maxHeight: 200,
                  }}
               >
                  <Typography
                     variant="caption"
                     component="pre"
                     sx={{
                        fontFamily: 'monospace',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        color: theme.palette.text.secondary,
                        m: 0,
                     }}
                  >
                     {errorStack}
                  </Typography>
               </Box>
            )}

            <Box sx={{mt: 3, display: 'flex', justifyContent: 'center', gap: 2}}>
               <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAction}
                  sx={{
                     px: 4,
                     py: 1,
                  }}
               >
                  {actionText}
               </Button>

               <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => window.location.reload()}
               >
                  Refresh Page
               </Button>
            </Box>
         </Paper>
      </MuiContainer>
   );
};

export default CrashPage;
