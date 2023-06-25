import * as React from 'react';
import {
    Avatar,
    Box,
    Button, Container,
    Divider,
    Grid,
    Paper,
    Typography,
} from '@mui/material';
import CreateOutlinedIcon from '@mui/icons-material/CreateOutlined';
import {useParams} from 'react-router-dom';
import Tab from '@mui/material/Tab';
import {red} from '@mui/material/colors';
import UserDetails from '../components/users/UserDetails';
import BankingDetails from '../components/users/BankingDetails';
import Header from '../components/header/Header';
import {TabContext, TabList, TabPanel} from '@mui/lab';
import Permissions from '../components/users/Permissions';
import {useAppSelector} from "../util/reduxHooks";

const User = () => {
    const users = useAppSelector((state) => state.users);
    const {userid} = useParams<{ userid?: string }>();
    const user = users[users.findIndex(({id}) => userid && id === userid)];

    const [value, setValue] = React.useState('1');

    const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    return (
        <Container>
            <Header header="User Profile">
                <Button
                    variant="contained"
                    color="primary"
                    startIcon={<CreateOutlinedIcon/>}
                >
                    Edit user details
                </Button>
            </Header>
            <Paper sx={{px: 3, my: 5, position: 'relative'}} elevation={0}>
                <Grid container spacing={4}>
                    <Grid item xs={5}>
                        <Box display="flex">
                            <Avatar>
                                {`${
                                    user.name.split(' ')[0].charAt(0) +
                                    user.name.split(' ')[1].charAt(0)
                                }`}
                            </Avatar>
                            <Box paddingLeft={3}>
                                <Typography variant="h5">{`${user.name}`}</Typography>
                                <Box paddingY={0.5}>
                                    <Typography variant="body2" color="text.secondary">
                                        Admin
                                    </Typography>
                                </Box>
                                <Box paddingY={0.5}>
                                    <Typography variant="body1">{`User ID: CP00${user.id}`}</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                    <Divider flexItem orientation="vertical"/>
                    <Grid container item spacing={2} xs={6}>
                        <Grid
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            item
                            xs={2}
                        >
                            Mobile
                        </Grid>
                        <Grid
                            item
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            xs={10}
                        >
                            {user.phone}
                        </Grid>
                        <Grid
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            item
                            xs={2}
                        >
                            Email
                        </Grid>
                        <Grid
                            item
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            xs={10}
                        >
                            {user.email}
                        </Grid>
                        <Grid
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            item
                            xs={2}
                        >
                            Address
                        </Grid>
                        <Grid
                            item
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            xs={10}
                        >
                            {`${user.address.house} ${user.address.city},  ${user.address.state}`}
                        </Grid>
                        <Grid
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            item
                            xs={2}
                        >
                            Gender
                        </Grid>
                        <Grid
                            item
                            container
                            alignItems="center"
                            justifyContent="flex-start"
                            xs={10}
                        >
                            {user.gender}
                        </Grid>
                    </Grid>
                </Grid>
            </Paper>
            <TabContext value={value}>
                <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
                    <TabList
                        value={value}
                        indicatorColor="primary"
                        textColor="primary"
                        onChange={handleChange}
                    >
                        <Tab label="Details" value="1"/>
                        <Tab label="Reports" value="2"/>
                        <Tab label="Permissions" value="3"/>
                        <Tab
                            label={
                                <Typography>
                                    Bank and Statutory&nbsp;
                                    <Box component="small" style={{color: red[200]}}>
                                        (Admins Only)
                                    </Box>
                                </Typography>
                            }
                            value="4"
                        />
                    </TabList>
                </Box>
                <TabPanel value="1">
                    {' '}
                    <UserDetails user={user}/>
                </TabPanel>
                <TabPanel value="2">Item Two</TabPanel>
                <TabPanel value="3">
                    <Permissions/>
                </TabPanel>
                <TabPanel value="4">
                    <BankingDetails/>
                </TabPanel>
            </TabContext>
        </Container>
    );
};

export default User;
