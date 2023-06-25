import React from 'react';
import {Button, Paper} from '@mui/material';
import {Link, useNavigate} from 'react-router-dom';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import {Box, styled} from '@mui/system';
import {grey} from '@mui/material/colors';
import navigation from '../../json/navigation.json';
import {useAuth} from '../../context/AuthProvider';
import MainMenu from './MainMenu';

const StyledButton = styled(Button)(({theme}) => ({
    fontSize: theme.spacing(2.25),
    height: theme.spacing(5.375),
    textTransform: 'inherit',
    color: theme.palette.mode === 'dark' ? grey[50] : grey[900],
}));

interface NavigationProps {
    sysActStatus: boolean;
}

const Navigation = ({sysActStatus}: NavigationProps) => {
    const {signOut, user} = useAuth();
    const navigate = useNavigate();
    const isSuccess = user && sysActStatus;

    return (
        <Paper
            component="nav"
            sx={{
                borderRadius: 0,
                display: 'flex',
                justifyContent: 'space-between',
                position: 'fixed',
                height: 50,
                width: '100%',
                zIndex: ({zIndex}) => zIndex.drawer + 1,
            }}
        >
            <Box sx={{display: 'flex', alignItems: 'center'}}>
                <Link
                    to="/"
                    onClick={(e) => (!isSuccess ? e.preventDefault() : undefined)}
                >
                    <StyledButton disabled={!isSuccess}>Main</StyledButton>
                </Link>
                {navigation.user.map(({pageName, options}, index) => {
                    const key: React.Key = `nav-button-${index}`;
                    return (
                        <MainMenu
                            pageName={pageName}
                            options={options}
                            key={key}
                            disabled={!isSuccess}
                        />
                    );
                })}
            </Box>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                }}
            >
                <div>
                    {navigation.admin.map(({pageName, options}, index) => {
                        const key: React.Key = `admin-nav-${index}`;
                        return (
                            <MainMenu
                                pageName={pageName}
                                options={options}
                                key={key}
                                disabled={!isSuccess}
                            />
                        );
                    })}
                </div>
                <StyledButton
                    disabled={!isSuccess}
                    onClick={() => signOut(() => navigate('/'))}
                    startIcon={<ExitToAppIcon/>}
                >
                    Logout
                </StyledButton>
            </Box>
        </Paper>
    );
};

export default Navigation;
