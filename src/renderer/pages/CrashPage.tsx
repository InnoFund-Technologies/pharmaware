import React from 'react';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import {Box, Button, Typography} from '@mui/material';

const CrashPage = () => {
    const handleReload = () => window.location.reload();

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'fixed',
                backgroundColor: '#121212',
                color: '#fff',
                top: 0,
                bottom: 0,
                right: 0,
                left: 0,
            }}
        >
            <div>
                <Box sx={{display: 'flex', alignItems: 'center', mb: 2}}>
                    <ErrorOutlineIcon style={{fontSize: 70}}/>
                    <Typography variant="h4" component="div" sx={{ml: 2}}>
                        System Error
                    </Typography>
                </Box>
                <Box sx={{pl: 10}}>
                    <div className="">
                        <Typography variant="h6" className="text-sentence-case">
                            An error occurred in the application and your Window could not be
                            served
                        </Typography>
                        <Typography sx={{fontWeight: 'bold', py: 2}}>
                            Try reloading the Window
                        </Typography>
                        <ul>
                            <li>
                                <Typography variant="body2">
                                    Contact System administrator for assistance if the problem
                                    persists
                                </Typography>
                            </li>
                            <li>
                                <Typography variant="body2" sx={{pt: 2}}>
                                    Connect to the internet to automatically warn the
                                    administrator
                                </Typography>
                            </li>
                        </ul>
                    </div>
                    <Box sx={{textAlign: 'right'}}>
                        <Button variant="contained">
                            Report error
                        </Button>
                        <Button
                            onClick={handleReload}
                            variant="contained"
                            color="primary"
                            sx={{ml: 2}}
                        >
                            Reload
                        </Button>
                    </Box>
                </Box>
            </div>
        </Box>
    );
};

export default CrashPage;
