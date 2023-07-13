import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import {useAuth} from '@renderer/context/AuthProvider';
import {useAppSelector} from "@renderer/util/reduxHooks";

export default function DispenseDetails() {
    const patient = useAppSelector((state) => state.patient);
    const {user} = useAuth();

    return (
        <>
            <Grid item sx={{display: 'flex', flexDirection: 'column'}} xs={12}>
                <Typography id="caption" color="textSecondary" variant="body2">
                    {`Patient-id: ${patient.id}`}
                </Typography>
                <Typography component="label" color="textSecondary" variant="h6">
                    {patient.name}
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', alignItems: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    Age:
                </Typography>
                <Typography id="email" variant="body2" sx={{ml: 1}}>
                    {/*{formatDistanceToNowStrict(new Date(patient.dob), {*/}
                    {/*  addSuffix: false,*/}
                    {/*  unit: 'year',*/}
                    {/*  roundingMethod: 'ceil',*/}
                    {/*})}*/}
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', ali: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    Rx:
                </Typography>
                <Typography id="email" variant="body2" sx={{ml: 1}}>
                    922691
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', ali: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    Dispenser:
                </Typography>
                <Typography id="email" variant="body2" sx={{ml: 1}}>
                    {user?.username}
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', ali: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    Physician:
                </Typography>
                <Typography id="email" variant="body2" sx={{ml: 1}}>
                    {patient.physician}
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', ali: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    Date:
                </Typography>
                <Typography
                    id="email"
                    title={`${Date().slice(3, 15)} , ${Date().slice(16, 25)}`}
                >
                    {`${Date().slice(3, 15)} , ${Date().slice(16, 25)}`}
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', ali: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    Address:
                </Typography>
                <Typography id="email" variant="body2" sx={{ml: 1}}>
                    567 Ellie rd Killarney, Bulawayo
                </Typography>
            </Grid>
            <Grid item sx={{display: 'flex', ali: 'flex-end'}} xs={3}>
                <Typography component="label" color="textSecondary" variant="body2">
                    MedAid No:
                </Typography>
                <Typography id="email" variant="body2" sx={{ml: 1}}>
                    NSU89155
                </Typography>
            </Grid>
        </>
    );
}
