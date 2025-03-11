import {Box, Paper, Typography, useTheme} from "@mui/material";
import * as React from "react";

interface Props {
   title: string;
   icon?: React.ReactNode;
   children?: React.ReactNode;
}

export const DashboardCard = (props: Props) => {
   const { title, icon, children } = props;
   const theme = useTheme();

   return (
      <Paper
         elevation={1}
         sx={{
            p: 2,
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
         }}
      >
         <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, pb: 1, borderBottom: `1px solid ${theme.palette.divider}` }}>
            {icon}
            <Typography variant="h6" component="h2" sx={{ ml: 1 }}>
               {title}
            </Typography>
         </Box>
         {children}
      </Paper>
   );
};
