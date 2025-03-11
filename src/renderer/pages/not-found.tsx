import {
   alpha,
   Box,
   Button,
   Container,
   InputBase,
   Paper,
   Typography,
   useTheme
} from "@mui/material";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HomeIcon from "@mui/icons-material/Home";

export default function NotFound() {
   const navigate = useNavigate();
   const theme = useTheme();
   const [searchValue, setSearchValue] = React.useState("");
   const isDarkMode = theme.palette.mode === 'dark';

   const handleSearch = (e) => {
      e.preventDefault();
      if (searchValue.trim()) {
         navigate(`/?q=${encodeURIComponent(searchValue)}`);
      }
   };

   return (
      <Container maxWidth="md" sx={{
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
            <Box sx={{
               mb: 4,
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
            }}>
               {/* Error code */}
               <Typography
                  variant="h1"
                  component="span"
                  sx={{
                     px: 3,
                     py: 1,
                     borderRadius: 2,
                     backgroundColor: alpha(theme.palette.error.main, 0.1),
                     color: theme.palette.error.main,
                     fontFamily: 'monospace',
                     fontWeight: 'bold',
                     mb: 3,
                     fontSize: { xs: '3rem', sm: '4rem' }
                  }}
               >
                  404
               </Typography>

               <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
                  Page Not Found
               </Typography>

               <Typography variant="body1" color="textSecondary" sx={{ mb: 4, maxWidth: 450 }}>
                  We couldn't find the page you're looking for. It might have been moved, deleted,
                  or perhaps it never existed.
               </Typography>

               {/* Quick links section */}
               <Box sx={{
                  width: '100%',
                  textAlign: 'left',
                  mb: 4,
                  p: 2,
                  borderRadius: 1,
                  backgroundColor: isDarkMode
                     ? alpha(theme.palette.grey[900], 0.5)
                     : alpha(theme.palette.grey[100], 0.4),
               }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                     Quick Navigation:
                  </Typography>
                  <Box sx={{
                     display: 'flex',
                     flexWrap: 'wrap',
                     gap: 2,
                     justifyContent: { xs: 'center', sm: 'flex-start' }
                  }}>
                     {[
                        { name: 'Alter script', path: '/' },
                        { name: 'Quotation', path: '/quotation' },
                        { name: 'Patients', path: '/patients' },
                        { name: 'Settings', path: '/settings' },
                        { name: 'Help', path: '/help' }
                     ].map((item) => (
                        <Button
                           key={item.name}
                           variant="outlined"
                           size="small"
                           onClick={() => navigate(item.path)}
                           sx={{
                              borderRadius: 4,
                              minWidth: 100
                           }}
                        >
                           {item.name}
                        </Button>
                     ))}
                  </Box>
               </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
               <Button
                  variant="contained"
                  color="primary"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => navigate(-1)}
                  sx={{ px: 3 }}
               >
                  Go Back
               </Button>

               <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<HomeIcon />}
                  onClick={() => navigate("/")}
                  sx={{ px: 3 }}
               >
                  Home Page
               </Button>
            </Box>
         </Paper>
      </Container>
   );
}