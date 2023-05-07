import {Box, Button} from '@mui/material';
import {Link} from 'react-router-dom';
import {styled} from '@mui/system';
import DrugDetails from '../components/dispense/DrugDetails';
import DispenseList from '../components/dispense/DispenseList';
import Section from '../containers/Section';
import {useAppSelector} from '../util/reduxHooks';
import {useAuth} from '../context/AuthProvider';
import {useDispense} from '../context/DispenseProvider';

const StyledButton = styled(Button)(({theme}) => ({
    width: 'fit-content',
    minWidth: '7rem',
    margin: theme.spacing(0, 2),
    height: '4rem',
    font: '18px bold',
    whiteSpace: 'nowrap',
    fontFamily: 'inherit',
}));

const Quotation = () => {
    const {activation} = useAppSelector((state) => state);
    const {user} = useAuth();
    const isSuccess = user && activation.status;
    const {dispenseList} = useDispense();

    return (
        <Section position="relative" noScroll>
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
                    <Link to="/">
                        <StyledButton variant="outlined">Exit</StyledButton>
                    </Link>
                </Box>
            </Box>
        </Section>
    );
};

export default Quotation;
