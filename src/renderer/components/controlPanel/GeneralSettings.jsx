import React from 'react';
import AccordionActions from '@mui/material/AccordionActions';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Avatar,
  Box,
  Button,
  Divider,
  FormHelperText,
  Grid,
  TextField,
} from '@mui/material';
import { CheckBox, DataList, RadioButtons } from '../../common/CustomInput';
import Header from '../header/Header';
// import logo from '../../../../assets/images/img-01.webp';

const GeneralSettings = () => {
  const [expanded, setExpanded] = React.useState(false);
  const [imgEl, setImgEl] = React.useState(null);
  const handleImageUpload = (event) => {
    setImgEl(URL.createObjectURL(event.target.files[0]));
  };
  const handleChange = (panel) => (_event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <>
      <Header header="General Settings" />
      <div>
        <Accordion
          expanded={expanded === 'Company name'}
          onChange={handleChange('Company name')}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <Typography>Company name</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Company logo</Typography>
                    <FormHelperText>
                      Shown on forms and purchase orders
                    </FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <label htmlFor="upload-logo">
                    {' '}
                    <Avatar
                      alt="log in avatar"
                      src={imgEl}
                      sizes=""
                      sx={{
                        width: (theme) => theme.spacing(15),
                        height: (theme) => theme.spacing(15),
                      }}
                    />
                  </label>
                  <input
                    hidden
                    id="upload-logo"
                    accept="image/*"
                    onChange={handleImageUpload}
                    type="file"
                  />
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Company name</Typography>
                    <FormHelperText>
                      Shown on sales forms and purchase orders
                    </FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter Name"
                    type="text"
                    id="reg_number"
                    variant="outlined"
                  />
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>EIN/SSN</Typography>
                    <FormHelperText>
                      Employer Identification number/Social Security Number
                    </FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <RadioButtons
                    options={['EIN', 'SSN']}
                    row
                    labelPlacement="top"
                  />
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter Name"
                    type="text"
                    id="reg_number"
                    variant="outlined"
                  />
                </Grid>
              </Grid>
            </Grid>
          </AccordionDetails>
          <Divider />
          <AccordionActions>
            <Button size="small">Cancel</Button>
            <Button size="small" color="primary">
              Save
            </Button>
          </AccordionActions>
        </Accordion>
        <Accordion
          expanded={expanded === 'Company Type'}
          onChange={handleChange('Company Type')}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2bh-content"
            id="panel2bh-header"
          >
            <Typography>Company Type</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Tax From</Typography>
                    <FormHelperText>
                      Shown on forms and purchase orders
                    </FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <DataList
                    fullWidth
                    size="small"
                    variant="outlined"
                    placeholder="enter tax form"
                    autoSelect
                    options={[
                      'Sole Proprietor',
                      'Partnership or limited liabilty company',
                      'Small business cooperation',
                      'Cooperation one or more shareholders',
                      'limited liability',
                      'Not sure/Other/None',
                    ]}
                  />
                </Grid>
              </Grid>
            </Grid>
          </AccordionDetails>
          <Divider />
          <AccordionActions>
            <Button size="small">Cancel</Button>
            <Button size="small" color="primary">
              Save
            </Button>
          </AccordionActions>
        </Accordion>
        <Accordion
          expanded={expanded === 'Contact Info'}
          onChange={handleChange('Contact Info')}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3bh-content"
            id="panel3bh-header"
          >
            <Typography>Contact Info</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Company Email</Typography>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Box>
                    <TextField
                      fullWidth
                      size="small"
                      type="email"
                      variant="outlined"
                      placeholder="email"
                    />
                    <CheckBox
                      label={
                        <FormHelperText>Same as company email</FormHelperText>
                      }
                    />
                  </Box>
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Customer-facing email</Typography>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Box>
                    <TextField
                      fullWidth
                      size="small"
                      type="email"
                      variant="outlined"
                      placeholder="email"
                    />
                  </Box>
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Company Mobile</Typography>
                    <FormHelperText>Shown on sales forms</FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Box>
                    <TextField
                      fullWidth
                      size="small"
                      variant="outlined"
                      placeholder="mobile"
                    />
                  </Box>
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Company website</Typography>
                    <FormHelperText>Shown on sales forms</FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Box>
                    <TextField
                      fullWidth
                      size="small"
                      variant="outlined"
                      placeholder="website"
                    />
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </AccordionDetails>
          <Divider />
          <AccordionActions>
            <Button size="small">Cancel</Button>
            <Button size="small" color="primary">
              Save
            </Button>
          </AccordionActions>
        </Accordion>
        <Accordion
          expanded={expanded === 'address'}
          onChange={handleChange('address')}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel4bh-content"
            id="panel4bh-header"
          >
            <Typography>Address</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Company Address</Typography>
                  </Box>
                </Grid>
                <Grid
                  container
                  spacing={1}
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      variant="outlined"
                      placeholder="street"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      size="small"
                      variant="outlined"
                      placeholder="city"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <DataList
                      fullWidth
                      size="small"
                      variant="outlined"
                      defaultValue="Bulawayo"
                      autoSelect
                      options={[
                        'Bulawayo',
                        'Harare',
                        'Manicaland',
                        'Mashonaland Central',
                        'Mashonaland East',
                        'Mashonaland West',
                        'Masvingo',
                        'Matabeleland North',
                        'Matabeleland South',
                      ]}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      variant="outlined"
                      placeholder="zip"
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={4}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Customer-facing address</Typography>
                    <FormHelperText>
                      Address where your customers contact you or send payments.
                      Shown on slaes forms
                    </FormHelperText>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Box>
                    <CheckBox defaultChecked label="Same as company address" />
                  </Box>
                </Grid>
              </Grid>
              <Grid container item xs={12} spacing={3}>
                <Grid container alignItems="center" item xs={7}>
                  <Box pl={6}>
                    <Typography>Legal Address</Typography>
                  </Box>
                </Grid>
                <Grid
                  container
                  justifyContent="flex-start"
                  alignItems="center"
                  item
                  xs={5}
                >
                  <Box>
                    <CheckBox defaultChecked label="Same as company address" />
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </AccordionDetails>
          <Divider />
          <AccordionActions>
            <Button size="small">Cancel</Button>
            <Button size="small" color="primary">
              Save
            </Button>
          </AccordionActions>
        </Accordion>
      </div>
    </>
  );
};

export default GeneralSettings;
