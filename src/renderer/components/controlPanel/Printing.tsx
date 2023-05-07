import {
  Box,
  Button,
  Divider,
  Grid,
  Grow,
  IconButton,
  Paper,
  Typography,
} from '@mui/material';
import { Add, DeleteOutlined, Print } from '@mui/icons-material';
import React from 'react';

const PrintTile = () => {
  const [mouseIn, setMouseIn] = React.useState(false);

  return (
    <Grid item xs={3} lg={2}>
      <Paper
        sx={{ position: 'relative' }}
        onMouseLeave={() => setMouseIn(false)}
        onMouseEnter={() => setMouseIn(true)}
      >
        {' '}
        <Grow
          in={mouseIn}
          style={{ position: 'absolute', top: '3%', right: '3%' }}
        >
          <IconButton size="small">
            <DeleteOutlined />
          </IconButton>
        </Grow>
        <Box
          display="flex"
          pt={1}
          height={150}
          flexDirection="column"
          justifyContent="space-around"
          alignItems="center"
        >
          <Print sx={{ fontSize: (theme) => theme.typography.pxToRem(48) }} />
          <Typography variant="h6">Printers</Typography>
        </Box>
      </Paper>
    </Grid>
  );
};

const Printers = () => (
  <>
    <Typography variant="h5">Printers</Typography>
    <Divider sx={{ my: 3 }} />
    <Paper sx={{ p: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Printers</Typography>
        <Button startIcon={<Add />} color="primary">
          Add Printer
        </Button>
      </Box>
    </Paper>
    <Box mt={3}>
      <Grid container spacing={3}>
        <PrintTile />
      </Grid>
    </Box>
  </>
);
export default Printers;
