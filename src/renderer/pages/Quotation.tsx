import {Box, Button, Container} from '@mui/material';
import {styled} from '@mui/system';
import DrugDetails from '../components/dispense/DrugDetails';
import DispenseList from '../components/dispense/DispenseList';
import {useAppSelector} from '../util/reduxHooks';
import {useAuth} from '../context/AuthProvider';
import {useDispense} from '../context/DispenseProvider';
import {useNavigate} from "react-router-dom";

const StyledButton = styled(Button)(({theme}) => ({
    width: 'fit-content',
    minWidth: '7rem',
    margin: theme.spacing(0, 2),
    height: '4rem',
    font: '18px bold',
    textTransform: 'initial',
    whiteSpace: 'nowrap',
    fontFamily: 'inherit',
}));

const Quotation = () => {
    const {activation} = useAppSelector((state) => state);
    const {user} = useAuth();
    const isSuccess = user && activation.status;
    const {dispenseList} = useDispense();
    const navigate = useNavigate()

    return (
        <Container>
            <DispenseList/>
            <Box
                sx={{
                    backgroundColor: ({palette}) => palette.background.paper,
                }}
            >
                <DrugDetails/>

                <Box display="flex" justifyContent="space-around">
                    <StyledButton variant="outlined">Print</StyledButton>
                    <StyledButton disabled={!isSuccess} variant="outlined">
                        Suspend
                    </StyledButton>
                    <StyledButton
                        href={`/dispensing/dispense/${2}`}
                        disabled={!isSuccess || dispenseList.length === 0}
                        variant="outlined"
                    >
                        Dispense
                    </StyledButton>
                    <StyledButton disabled={!isSuccess} variant="outlined">
                        Edit Items
                    </StyledButton>
                    <StyledButton disabled={!isSuccess} variant="outlined">
                        Delete Rx
                    </StyledButton>
                    <StyledButton variant="outlined">
                        Clear
                    </StyledButton>
                    <StyledButton variant="outlined" onClick={() => navigate('/')}>
                        Exit
                    </StyledButton>

                </Box>
            </Box>
        </Container>
    );
};

export default Quotation;
