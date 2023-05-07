import React from 'react';
import {
    Accordion,
    AccordionActions,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Divider,
    FormHelperText,
    Typography,
} from '@mui/material';
import {ExpandMore, Stars} from '@mui/icons-material';
import Section from '../containers/Section';
import {useDisplay} from '../context/DisplayProvider';

const License = () => {
    const {handleModal} = useDisplay();
    return (
        <Section>
            <Box sx={{paddingBottom: 3}}>
                <Typography variant="h5" sx={{paddingBottom: 3}}>
                    Subscriptions
                </Typography>
                <FormHelperText filled>
                    The following subscriptions are being used on this PC
                </FormHelperText>
            </Box>
            <div>
                <Accordion className="rm-b-Accordion">
                    <AccordionSummary
                        expandIcon={<ExpandMore/>}
                        aria-controls="panel1c-content"
                        id="panel1c-header"
                    >
                        <Box display="flex" alignItems="center" fontSize={16} py={1} px={2}>
                            <Box display="flex" pr={2} alignItems="inherit">
                                <Stars fontSize="large"/>
                            </Box>
                            <span> Expires:&nbsp;</span>
                            <span>
                February 16 2021&nbsp;
                                <Box component="span" color="error.main">
                  (3 days left)
                </Box>
              </span>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails>
            <span>
              <span className="">Subscription:&nbsp;</span>{' '}
                <pre className=" font-size-16">A000-0000-0000-0000</pre>
            </span>
                        <br/>
                    </AccordionDetails>
                    <Divider/>
                    <AccordionActions>
                        <Button variant="contained" color="primary">
                            Buy Now
                        </Button>
                        <Button variant="contained" color="primary">
                            Extent Subscription
                        </Button>
                        <Button
                            color="primary"
                            variant="outlined"
                            onClick={() =>
                                handleModal({
                                    show: 'dialog.password',
                                    data: {
                                        title: 'Enter Subscription Key',
                                        action: [
                                            {
                                                name: 'Activate',
                                            },
                                        ],
                                    },
                                })
                            }
                        >
                            Enter Key
                        </Button>
                    </AccordionActions>
                </Accordion>
            </div>
        </Section>
    );
};

export default License;
