import {
    BookOutlined, CurrencyExchangeOutlined,
    DescriptionOutlined,
    History,
    LabelOutlined,
    NoteOutlined,
    PersonAddOutlined,
    PersonOutlineOutlined,
} from '@mui/icons-material';
import {
    Button,
    CSSObject,
    Grid,
    Paper,
    styled,
    Theme,
    Typography,
} from '@mui/material';
import {grey} from '@mui/material/colors';
import {useDisplay} from '../../context/DisplayProvider';
import {useAppSelector} from '../../util/reduxHooks';

const styles = (theme: Theme): CSSObject => ({
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    whiteSpace: 'nowrap',
    textTransform: 'inherit',
    alignItems: 'center',
    fontSize: theme.typography.pxToRem(16),
    width: '100%',
    maxWidth: theme.spacing(17),
    height: theme.spacing(14),
    borderColor: grey[600],
    '&:hover': {
        borderColor: theme.palette.mode === 'dark' ? '#90caf9' : '#1976d2',
        backgroundColor: 'rgba(144, 202, 249, 0.08)',
    },
});

const CustomButton = styled(Button)(({theme}) => styles(theme));

const QuickLinks = () => {
    const sysActStatus = useAppSelector((state) => state.activation.status);
    const {handleModal} = useDisplay();

    return (
        <Paper
            sx={{
                px: 3,
                pb: 3,
                pt: 2,
                borderRadius: 3,
                boxShadow: ({palette}) => (palette.mode === 'dark' ? 4 : 2),
            }}
        >
            <Typography variant="h5" sx={{pb: 2}} component="div">
                Quick Links
            </Typography>
            <Grid
                container
                spacing={2}
                justifyContent="space-around"
                alignItems="center"
            >
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/dispensing/patients"
                        variant="outlined"
                        color="inherit"
                    >
                        <PersonOutlineOutlined sx={{fontSize: 50, mb: 0.3}}/>
                        Patients
                    </CustomButton>
                </Grid>

                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/transactions/history"
                        variant="outlined"
                        color="inherit"
                    >
                        <History sx={{fontSize: 50, mb: 0.3}}/>
                        History
                    </CustomButton>
                </Grid>
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/dispensing/patients/manage/add"
                        variant="outlined"
                        color="inherit"
                    >
                        <PersonAddOutlined sx={{fontSize: 50, mb: 0.3}}/>
                        New Patients
                    </CustomButton>
                </Grid>
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/dispensing/quotation"
                        variant="outlined"
                        color="inherit"
                    >
                        <NoteOutlined sx={{fontSize: 50, mb: 0.3}}/>
                        Quotation
                    </CustomButton>
                </Grid>
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/dispensing/alter-script"
                        variant="outlined"
                        color="inherit"
                    >
                        <DescriptionOutlined sx={{fontSize: 50, mb: 0.3}}/>
                        Alter Script
                    </CustomButton>
                </Grid>
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/general/labels"
                        variant="outlined"
                        color="inherit"
                    >
                        <LabelOutlined sx={{fontSize: 55}}/>
                        Labels
                    </CustomButton>
                </Grid>
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        onClick={() =>
                            handleModal({
                                show: 'modal.read_Z',
                            })
                        }
                        variant="outlined"
                        color="inherit"
                    >
                        <BookOutlined sx={{fontSize: 50, mb: 0.3}}/>Z Read
                    </CustomButton>
                </Grid>
                <Grid item xs={3}>
                    <CustomButton
                        disabled={!sysActStatus}
                        href="/transactions/pos/tender"
                        variant="outlined"
                        color="inherit"
                    >
                        <CurrencyExchangeOutlined sx={{fontSize: 50, mb: 0.3}}/>
                        POS
                    </CustomButton>
                </Grid>
            </Grid>
        </Paper>
    );
};

export default QuickLinks;
