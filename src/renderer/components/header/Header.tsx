import * as React from 'react';
import {Box, Divider, InputAdornment, Stack, TextField, Typography} from '@mui/material';
import {CSSObject} from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";

interface HeaderProps {
    children?: React.ReactNode | React.ReactNode[];
    divider: boolean;
    my?: number;
    searchFunc?: () => void;
    header: string;
    sx?: CSSObject
}

const Header = (props: HeaderProps) => {
    const {searchFunc, header, children, sx, my, divider, ...other} = props;

    return (
        <Box sx={sx}>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                mb={3}
            >
                <Typography
                    sx={{textTransform: 'inherit'}}
                    variant="h5"
                    id="transactions"
                    component="div"
                >
                    {header}
                </Typography>
                <Box width={422} textAlign="right">
                    {children ||
                        (Boolean(searchFunc) && (
                            <TextField
                                placeholder={'Search here...'}
                                fullWidth
                                {...other}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon/>
                                        </InputAdornment>
                                    ),
                                }}/>
                        ))}
                </Box>
            </Stack>
            {divider && <Divider sx={{my: my || 2}}/>}
        </Box>
    );
};

Header.defaultProps = {
    children: undefined,
    divider: false,
    searchFunc: false,
};
export default Header;
