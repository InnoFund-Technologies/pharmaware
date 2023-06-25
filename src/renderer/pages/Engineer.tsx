import React from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import MuiTabPanel from '@mui/lab/TabPanel';
import Box from '@mui/material/Box';
import Header from "@renderer/components/header/Header";
import {Button, Container, Divider, Grid, Stack, TextField} from "@mui/material";
import StorageIcon from '@mui/icons-material/Storage';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const {children, value, index, ...other} = props;

    return (
        <Box
            role="tabpanel"
            sx={{width: '80%'}}
            hidden={value !== index}
            id={`vertical-tab-panel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            {...other}
        >
            {value === index && (<Box sx={{p: 3, pl: 5}}>{children}</Box>)}
        </Box>
    );
}

function a11yProps(index: number) {
    return {
        id: `engineer-tab-${index}`,
        'aria-controls': `engineer-tab-panel-${index}`,
    };
}

const Engineer = () => {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Container sx={{p: 4}}>
            <Header header={"Engineer Menu"} sx={{px: 4}}/>
            <Box
                sx={{flexGrow: 1, bgcolor: 'background.paper', display: 'flex', pt: 4}}
            >
                <Tabs
                    orientation="vertical"
                    variant="scrollable"
                    value={value}
                    onChange={handleChange}
                    aria-label="Vertical tabs example"
                    sx={{borderRight: 1, borderColor: 'divider', width: 185}}
                >
                    <Tab label="Data Source" {...a11yProps(0)} iconPosition={'start'}
                         icon={<StorageIcon/>}/>
                </Tabs>
                <TabPanel value={value} index={0}>
                    <Grid container spacing={'3'}>
                        <Grid item xs={7}>
                            <TextField id={'database-name'} label={'Database name'} required/>
                        </Grid>
                        <Grid item xs={7}>
                            <TextField id={'comment'} label={'Comment'} sx={{mt: 3}}/>
                        </Grid>
                        <Grid item xs={11}>
                            <Box sx={{width: '100%', typography: 'body1', mt: 4}}>
                                <TabContext value={'1'}>
                                    <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
                                        <TabList onChange={handleChange} aria-label="lab API tabs example">
                                            <Tab label="General" value="1"/>
                                        </TabList>
                                    </Box>
                                    <MuiTabPanel value="1">
                                        <Grid container spacing={3}>
                                            <Grid item xs={9}>
                                                <TextField id={'localhost'} label={'Host'} required/>
                                            </Grid>
                                            <Grid item xs={3}>
                                                <TextField id={'port'} label={'Port'}/>
                                            </Grid>
                                            <Grid item xs={9}>
                                                <TextField id={'user'} label={'User'}/>
                                            </Grid>
                                            <Grid item xs={9}>
                                                <TextField id={'password'} label={'Password'} type={'password'}/>
                                            </Grid>
                                            <Grid item xs={9}>
                                                <TextField id={'url'} label={'URL'}/>
                                            </Grid>
                                        </Grid>
                                    </MuiTabPanel>
                                </TabContext>
                            </Box>
                        </Grid>
                        <Grid item xs={12}>
                            <Divider/>
                            <Stack justifyContent={'end'} direction={'row'} sx={{p: 3}} spacing={3}>
                                <Button variant={"outlined"}>Test Connection</Button>
                                <Button variant={"contained"}>Save Details</Button>
                            </Stack>
                        </Grid>
                    </Grid>
                </TabPanel>

            </Box>
        </Container>
    )
        ;
}

export default Engineer
