import * as React from 'react';
import {Box, Container, Grid, Typography} from '@mui/material';
import QuickLinks from '../components/main/QuickLinks';
import MainSearchTile from '../components/main/MainSearchTile';
import {useDateFormatter} from "../context/UtilityProvider";
import StatusBarSpinner from "@renderer/components/main/StatusBarSpinner";
// import useKeyboardShortcuts from "../common/hooks/useKeyboardShortcuts";

const ActivationStatus = React.lazy(
    () => import('../components/main/ActivationStatus')
);

const Main = () => {
    // useKeyboardShortcuts([
    //     {key: 's', action: () => console.log('s presses')},
    // ]);

    const {textFormat} = useDateFormatter();


    return (
        <Container sx={{overflow: 'auto'}}>
            <ActivationStatus/>
            <Grid container spacing={2}>
                <Grid item xs={5} lg={6}>
                    <MainSearchTile/>
                </Grid>
                <Grid item xs={7} lg={6}>
                    <QuickLinks/>
                </Grid>
                <StatusBarSpinner/>
            </Grid>
            <Box sx={{
                position: 'fixed',
                width: '100%',
                height: 25,
                bottom: 0,
                right: 0,
                px: 1,
                bgcolor: '#0056b3'
            }}>
                <Typography color="text.secondary" variant="subtitle2" sx={{lineHeight: '25px'}}>
                    {textFormat.format(new Date()).replace('at', '|')}
                </Typography>

            </Box>
        </Container>
    );
};

export default Main;
