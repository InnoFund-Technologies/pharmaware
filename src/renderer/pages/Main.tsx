import * as React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import QuickLinks from '../components/main/QuickLinks';
import MainSearchTile from '../components/main/MainSearchTile';

const ActivationStatus = React.lazy(
  () => import('../components/main/ActivationStatus')
);

const Main = () => {
  const [dateString, setDateString] = React.useState<string>('');

  React.useEffect(
    () =>
      setDateString(
        `${Date().split(' ')[0]}, ${Date().split(' ')[1]} ${
          Date().split(' ')[2]
        }, ${Date().split(' ')[3]} | ${Date().split(' ')[4].slice(0, 5)}`
      ),
    []
  );

  const getDateTime = React.useCallback(() => {
    const date = Date().split(' ');
    setDateString(
      `${date[0]}, ${date[1]} ${date[2]}, ${date[3]} | ${date[4].slice(0, 5)}`
    );
  }, []);

  React.useEffect(() => {
    const timer = setInterval(getDateTime, 1000);
    return () => clearInterval(timer);
  }, [getDateTime]);

  return (
    <Box p={2}>
      <ActivationStatus />
      <Grid container spacing={2}>
        <Grid item xs={5} lg={6}>
          <MainSearchTile />
        </Grid>
        <Grid item xs={7} lg={6}>
          <QuickLinks />
        </Grid>
        <Grid item xs={12}>
          <Typography color="text.secondary" variant="subtitle2">
            {dateString}
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Main;
