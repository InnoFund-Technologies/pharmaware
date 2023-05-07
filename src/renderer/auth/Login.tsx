import * as React from 'react';
import {
    Button,
    TextField,
    Paper,
    Typography,
    Stack,
    Autocomplete,
    capitalize,
    Box,
    Divider,
} from '@mui/material';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {PassWord} from '../common/CustomInput';
import Section from '../containers/Section';
import {useAuth} from '../context/AuthProvider';
import {useAppSelector} from '../util/reduxHooks';

interface LocationState {
    from: string;
}

const Login = () => {
    const {designations} = useAppSelector((state) => state);
    const {isError, signIn, resetErrors} = useAuth();
    const [isLocum, setIsLocum] = React.useState<boolean>(false);
    const location = useLocation();
    const navigate = useNavigate();

    const users = useAppSelector((state) => state.users);

    const state = location.state as LocationState;
    const {from} = state;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const username = formData.get('username') as string;
        const password = formData.get('password') as string;
        const designation = formData.get('designation') as string;

        signIn({username, password, designation}, () =>
            navigate(from || '/', {replace: true})
        );
    };

    const handleChange = () => isError && resetErrors();

    return (
        <Paper
            component="form"
            autoComplete="on"
            autoCorrect="off"
            onSubmit={handleSubmit}
            noValidate
            sx={{
                width: 460,
                position: 'absolute',
                textAlign: 'center',
                borderRadius: 4,
                p: 3,
                left: '50%',
                top: '56%',
                transform: 'translate(-50%,-50%)',
            }}
        >
            <Stack spacing={4} sx={{position: 'relative'}}>
                <Typography variant="h4" sx={{textTransform: 'initial'}}>
                    Log in
                </Typography>
                <Box marginTop={3} marginBottom={5}>
                    <Divider/>
                </Box>

                {(isLocum && (
                    <TextField
                        type="text"
                        autoFocus
                        required
                        error={isError}
                        spellCheck="false"
                        fullWidth
                        name="username"
                        id="username"
                        onChange={handleChange}
                    />
                )) || (
                    <Autocomplete
                        sx={{textTransform: 'capitalize'}}
                        options={users.map((n: { name: string }) => `${n.name}`)}
                        disableClearable
                        noOptionsText="User not found"
                        autoHighlight
                        openOnFocus
                        renderInput={(p) => (
                            <TextField
                                {...p}
                                variant="outlined"
                                name="username"
                                id="username"
                                label="Username"
                            />
                        )}
                    />
                )}
                <PassWord
                    fullWidth
                    sx={{marginTop: 4}}
                    error={isError}
                    name="password"
                    id="password"
                    required
                    label="Password"
                    onChange={handleChange}
                    variant="outlined"
                />
                <Autocomplete
                    sx={{textTransform: 'capitalize'}}
                    onChange={(_event, designation) =>
                        setIsLocum(designation === 'new locum')
                    }
                    defaultValue="Pharmacist"
                    options={designations.map((n: { name: string }) => n.name)}
                    isOptionEqualToValue={(n, v) => capitalize(n) === capitalize(v)}
                    disableClearable
                    autoHighlight
                    openOnFocus
                    renderInput={(p) => (
                        <TextField
                            {...p}
                            variant="outlined"
                            name="designation"
                            id="designation"
                            label="Designation"
                        />
                    )}
                />
                <Button
                    type="submit"
                    variant="contained"
                    sx={{my: 3, px: 4}}
                    color="primary"
                >
                    {isLocum ? 'Register' : 'Log in'}
                </Button>
                <Typography
                    component={Link}
                    to="/dispensing/quotation"
                    color="text.secondary"
                    sx={{textTransform: 'initial'}}
                >
                    <i>Make a quotation!</i>
                </Typography>
            </Stack>
        </Paper>
    );
};

export default Login;
