import {Box, Button, Container, Paper, Typography, useTheme} from "@mui/material";
import * as React from "react";
import {useNavigate} from "react-router-dom";
import {keyframes} from "@mui/system";

// Create animation keyframes
const float = keyframes`
    0% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-20px);
    }
    100% {
        transform: translateY(0px);
    }
`;

const pulse = keyframes`
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
    100% {
        transform: scale(1);
    }
`;

export default function NotFound() {
   const navigate = useNavigate();
   const theme = useTheme();

   return (
      <Container maxWidth="md" sx={{overflow: 'hidden'}}>
         <Box
            sx={{
               display: "flex",
               flexDirection: "column",
               alignItems: "center",
               justifyContent: "center",
               minHeight: "100vh",
               textAlign: "center",
               gap: 4,
            }}
         >
            <Paper
               elevation={3}
               sx={{
                  padding: 5,
                  borderRadius: 4,
                  backgroundColor: theme.palette.background.paper,
                  width: "100%",
                  maxWidth: 600,
               }}
            >
               {/* Error code with animation */}
               <Typography
                  variant="h1"
                  component="div"
                  sx={{
                     fontWeight: 800,
                     color: theme.palette.primary.main,
                     fontSize: "7rem",
                     animation: `${pulse} 2s infinite ease-in-out`,
                     mb: 2,
                  }}
               >
                  404
               </Typography>

               {/* SVG Illustration */}
               <Box
                  sx={{
                     my: 3,
                     animation: `${float} 6s infinite ease-in-out`,
                  }}
               >
                  <svg width="200" height="120" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
                     <rect x="70" y="90" width="60" height="30" rx="5" fill={theme.palette.primary.main}/>
                     <circle cx="100" cy="50" r="30" fill={theme.palette.secondary.main}/>
                     <path d="M85 50 A15 15 0 0 0 115 50" stroke="white" strokeWidth="3" fill="none"/>
                     <circle cx="85" cy="40" r="5" fill="white"/>
                     <circle cx="115" cy="40" r="5" fill="white"/>
                  </svg>
               </Box>

               {/* Message text */}
               <Typography
                  variant="h4"
                  sx={{
                     fontWeight: 600,
                     mb: 1,
                     background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                     backgroundClip: "text",
                     textFillColor: "transparent",
                     WebkitBackgroundClip: "text",
                     WebkitTextFillColor: "transparent",
                  }}
               >
                  Oops! Page Not Found
               </Typography>

               <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{mb: 4}}
               >
                  The page you're looking for seems to have wandered off. Let's get you back on track.
               </Typography>

               {/* Action buttons */}
               <Box sx={{display: "flex", justifyContent: "center", gap: 2}}>
                  <Button
                     variant="contained"
                     color="primary"
                     size="large"
                     onClick={() => navigate(-1)}
                     sx={{
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                        transition: "all 0.3s",
                        "&:hover": {
                           transform: "translateY(-3px)",
                           boxShadow: 4,
                        }
                     }}
                  >
                     Go Back
                  </Button>

                  <Button
                     variant="outlined"
                     color="secondary"
                     size="large"
                     onClick={() => navigate("/")}
                     sx={{
                        borderRadius: 2,
                        px: 3,
                        py: 1,
                        transition: "all 0.3s",
                        "&:hover": {
                           transform: "translateY(-3px)",
                           boxShadow: 2,
                        }
                     }}
                  >
                     Home Page
                  </Button>
               </Box>
            </Paper>
         </Box>
      </Container>
   );
}