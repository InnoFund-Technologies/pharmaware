import {Button, Grid, Paper, Typography} from '@mui/material';
import {green} from '@mui/material/colors';
import {Add} from '@mui/icons-material';
import {IPatient} from "../../interface";
import {useDateFormatter} from "../../context/UtilityProvider";

interface ProfileContentProps {
    patient: IPatient | null;
}

export default function ProfileContent(props: ProfileContentProps) {
    const {subtractDates} = useDateFormatter();
    const {patient} = props;
    const age = subtractDates(new Date(patient.dateOfBirth));

    return (
        <Grid
            container
            sx={{
                height: 'fit-content',
                position: {lg: 'sticky'},
                top: '-32px',
            }}
            spacing={2}
            item
            xs={12}
            lg={3}
        >
            <Grid item xs={4} lg={12}>
                <Paper sx={{borderRadius: 4, p: 2, height: '100%'}}>
                    <Grid container sx={{minHeight: 158}}>
                        <Grid
                            container
                            item
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Typography
                                variant="h5"
                                sx={{mb: 1.1, textTransform: 'capitalize'}}
                                title={patient?.name}
                                noWrap>
                                {patient?.name}
                            </Typography>
                        </Grid>
                        <Grid item sx={{mb: 1.1, color: green[500], fontSize: '0.9rem'}}>
                            Active
                        </Grid>
                        <Grid
                            container
                            item
                            alignItems="center"
                            sx={{mb: 1.1}}
                            justifyContent="space-between"
                        >
                            <Grid container item xs={5} alignItems="center" sx={{mb: 1.1}}>
                                <Typography>Age</Typography>
                            </Grid>
                            <Grid
                                container
                                item
                                xs={7}
                                alignItems="center"
                                sx={{mb: 1.1}}
                                justifyContent="flex-start"
                            >
                                <Typography>
                                    {age}
                                </Typography>
                            </Grid>
                        </Grid>
                        <Grid
                            container
                            item
                            alignItems="center"
                            sx={{mb: 1.1}}
                            justifyContent="space-between"
                        >
                            <Grid container item xs={5} alignItems="center" sx={{mb: 1.1}}>
                                <Typography>Gender</Typography>
                            </Grid>
                            <Grid
                                container
                                item
                                xs={7}
                                alignItems="center"
                                sx={{mb: 1.1}}
                                justifyContent="flex-start"
                            >
                                <Typography sx={{textTransform: 'capitalize'}}>
                                    {patient?.gender}
                                </Typography>
                            </Grid>
                        </Grid>
                    </Grid>
                </Paper>
            </Grid>
            <Grid item xs={4} lg={12}>
                <Paper sx={{borderRadius: 4, p: 2, height: '100%'}}>
                    <Grid container sx={{minHeight: 158}}>
                        <Grid item>
                            <Typography variant="h6" sx={{mb: 1.1}}>
                                Allergies
                            </Typography>
                        </Grid>
                        <Grid
                            container
                            item
                            alignItems="center"
                            sx={{mb: 1.1}}
                            justifyContent="space-between"
                        >
                            <Grid container item xs={7} alignItems="center" sx={{mb: 1.1}}>
                                <Typography>Penicillin</Typography>
                            </Grid>
                            <Grid
                                container
                                item
                                xs={5}
                                alignItems="center"
                                sx={{mb: 1.1}}
                                justifyContent="flex-start"
                            >
                                <Typography>High</Typography>
                            </Grid>
                        </Grid>
                        <Grid
                            container
                            item
                            alignItems="center"
                            sx={{mb: 1.1}}
                            justifyContent="space-between"
                        >
                            <Grid container item xs={7} alignItems="center" sx={{mb: 1.1}}>
                                <Typography>Tilorone</Typography>
                            </Grid>
                            <Grid
                                container
                                item
                                xs={5}
                                alignItems="center"
                                sx={{mb: 1.1}}
                                justifyContent="flex-start"
                            >
                                <Typography>Medium</Typography>
                            </Grid>
                        </Grid>
                        <Grid item>
                            <Button startIcon={<Add/>}>Add allergy</Button>
                        </Grid>
                    </Grid>
                </Paper>
            </Grid>
            <Grid item xs={4} lg={12}>
                <Paper sx={{borderRadius: 4, p: 2, height: '100%'}}>
                    <Grid sx={{minHeight: 158}}>
                        <Typography variant="h6" sx={{mb: 1.1}}>
                            Notes
                        </Typography>
                        <Typography>
                            Knee pain, Headache, Last time he looked sick
                        </Typography>
                    </Grid>
                </Paper>
            </Grid>
        </Grid>
    );
}
