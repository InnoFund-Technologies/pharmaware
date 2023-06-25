import {Container, Grid, Paper} from '@mui/material';
import {useParams} from 'react-router-dom';
import DispenseDetails from '../components/dispense/DispenseDetails';

export default function Dispense() {
    const {rx} = useParams<{ rx: string }>();
    return (
        <Container>
            <Paper sx={{p: 2}}>
                <Grid container spacing={1}>
                    <DispenseDetails/>
                </Grid>
            </Paper>
            <Grid container spacing={2}>
                <Grid item xs={4}/>
                <Grid item xs={8}/>
            </Grid>
        </Container>
    );
}
