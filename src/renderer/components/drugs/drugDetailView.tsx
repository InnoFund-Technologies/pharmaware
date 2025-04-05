import * as React from 'react';
import {
   Box,
   Card,
   CardContent,
   Checkbox,
   FormControlLabel,
   InputAdornment,
   Paper,
   Stack,
   Tab,
   Tabs,
   TextField,
   Typography
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {fetchDrug} from "@redux/slices/drugs/drugSlice";

interface Props {
   drugId: number;
}

const DrugViewPage = (props: Props) => {
   const [tabValue, setTabValue] = React.useState(0);
   const dispatch = useAppDispatch();
   const {drugId} = props;
   const {drug, status} = useAppSelector((state) => state.drug)
   const handleTabChange = (_: unknown, newValue: React.SetStateAction<number>) => {
      setTabValue(newValue);
   };

   React.useEffect(() => {
      if (drugId && status === 'idle') {
         dispatch(fetchDrug(drugId))
      }
   }, [drugId])


   // Extract primary strength (assuming isPrimary is true for the primary strength)
   const primaryStrength = drug?.strength?.find(s => s.isPrimary);
   const {value: strengthValue, unit} = primaryStrength || {value: null, unit: null};

   // Extract primary form (assuming the first form is the primary one)
   const primaryForm = drug?.forms?.[0];

   // Extract manufacturer (assuming the first manufacturer is the primary one)
   const primaryManufacturer = drug?.manufacturers?.[0];

   // Extract prices (assuming the first price is the current one)
   const currentPrice = drug?.prices?.[0];

   return (
      <Box sx={{
         height: '100vh',
         width: '100%',
         boxSizing: 'border-box'
      }}>

         {/* Main Content */}
         <Paper elevation={0} sx={{p: 2, mb: 2, borderRadius: 2}}>
            {/* Drug Header */}
            <Box sx={{display: 'flex', alignItems: 'flex-start', mb: 2}}>
               <Box sx={{borderLeft: '4px solid #f06060', pl: 2, flexGrow: 1}}>
                  <Typography variant="h5" sx={{fontWeight: 500}}>
                     {drug?.tradeName}
                  </Typography>
               </Box>
               <Box sx={{textAlign: 'right'}}>
                  <Typography variant="caption" color="textSecondary">
                     DIN: {drug?.registrationNo}
                  </Typography>
                  <Box sx={{mt: 1}}>
                     {/* Barcode Placeholder */}
                     <Typography variant="caption" sx={{letterSpacing: 2}}>
                        {drug?.qrCode || '||||| ||| ||| || ||| ||'}
                     </Typography>
                  </Box>
               </Box>
            </Box>

            <Grid container spacing={4}>
               {/* Left Column */}
               <Grid size={{xs: 12, md: 9}}>
                  <Grid container spacing={3}>
                     {/* Row 1 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Generic
                        </Typography>
                        <Typography variant="body2">
                           {drug?.genericName}
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 3}}>
                        <Typography variant="caption" color="textSecondary">
                           Strength
                        </Typography>
                        <Typography variant="body2">
                           {strengthValue} {unit?.name}
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 3}}>
                        <Typography variant="caption" color="textSecondary">
                           Schedule
                        </Typography>
                        <Typography variant="body2">
                           {drug?.category?.name || 'Not specified'}
                        </Typography>
                     </Grid>

                     {/* Row 2 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Description
                        </Typography>
                        <Typography variant="body2">
                           {primaryForm?.description || 'Not specified'}
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 3}}>
                        <Typography variant="caption" color="textSecondary">
                           Followup (Days)
                        </Typography>
                        <Typography variant="body2">
                           Not specified
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 3}}>
                        <Typography variant="caption" color="textSecondary">
                           Oral/Written
                        </Typography>
                        <Typography variant="body2">
                           {primaryForm?.name || 'Not specified'}
                        </Typography>
                     </Grid>

                     {/* Row 3 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Equivalent to
                        </Typography>
                        <Typography variant="body2">
                           {drug?.genericName}
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 3}}>
                        <Typography variant="caption" color="textSecondary">
                           Form
                        </Typography>
                        <Typography variant="body2">
                           {primaryForm?.name || 'Not specified'}
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 3}}>
                        <Typography variant="caption" color="textSecondary">
                           Route
                        </Typography>
                        <Typography variant="body2">
                           Oral
                        </Typography>
                     </Grid>

                     {/* Row 4 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Default Signature
                        </Typography>
                        <Typography variant="body2">
                           -
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Manufacturer
                        </Typography>
                        <Typography variant="body2">
                           {primaryManufacturer?.name || 'Not specified'}
                        </Typography>
                     </Grid>

                     {/* Row 5 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Generic Type
                        </Typography>
                        <Typography variant="body2">
                           Generic Multi Source
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Price Group
                        </Typography>
                        <Box sx={{display: 'flex', alignItems: 'center'}}>
                           <Typography variant="body2">
                              {currentPrice ? `$${currentPrice.sellingPrice}` : 'Not Set'}
                           </Typography>
                           <ExpandMoreIcon fontSize="small" sx={{ml: 1, color: '#aaa'}}/>
                        </Box>
                     </Grid>

                     {/* Labels & Packaging Header */}
                     <Grid size={{xs: 12}}>
                        <Typography variant="caption" sx={{color: '#999', fontWeight: 500, letterSpacing: 1}}>
                           LABELS / PACKAGING
                        </Typography>
                     </Grid>

                     {/* Row 6 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Drug line 1
                        </Typography>
                        <Typography variant="body2">
                           Default (Brand)
                        </Typography>
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Department
                        </Typography>
                        <Box sx={{display: 'flex', alignItems: 'center'}}>
                           <Typography variant="body2">
                              Not Set
                           </Typography>
                           <ExpandMoreIcon fontSize="small" sx={{ml: 1, color: '#aaa'}}/>
                        </Box>
                     </Grid>

                     {/* Row 7 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="caption" color="textSecondary">
                           Drug line 2
                        </Typography>
                        <Typography variant="body2">
                           Default (Generic)
                        </Typography>
                     </Grid>
                  </Grid>
               </Grid>

               {/* Right Column */}
               <Grid size={{xs: 12, md: 3}}>
                  {/* Pill Image */}
                  <Box sx={{
                     border: '1px dashed #ddd',
                     borderRadius: 1,
                     p: 2,
                     height: 150,
                     mb: 3,
                     display: 'flex',
                     flexDirection: 'column',
                     alignItems: 'center',
                     justifyContent: 'center'
                  }}>
                     <Box sx={{
                        bgcolor: '#f0f0f0',
                        width: 80,
                        height: 30,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#888',
                        fontSize: 12,
                        mb: 1
                     }}>
                        {primaryManufacturer?.name?.substring(0, 3).toUpperCase() || 'APO'}
                     </Box>
                     <Box sx={{
                        bgcolor: '#f0f0f0',
                        width: 80,
                        height: 30,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#888',
                        fontSize: 12
                     }}>
                        {primaryStrength ? `${primaryStrength.value} ${unit?.name}` : 'CF 250'}
                     </Box>
                  </Box>

                  {/* Specifications */}
                  <Box>
                     <Typography variant="subtitle2" sx={{mb: 1}}>
                        SPECIFICATIONS
                     </Typography>
                     <Stack
                        direction={"column"}
                        sx={{
                           border: '1px dashed #ddd',
                           borderRadius: 1,
                           p: 2,
                        }}>
                        <FormControlLabel
                           control={<Checkbox checked={drug?.negativeDispense} size="small"/>}
                           label={<Typography variant="body2">Negative Dispense</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox checked={drug?.hasPrePacks} size="small"/>}
                           label={<Typography variant="body2">Dispense as Pack</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox size="small"/>}
                           label={<Typography variant="body2">Ward Stock</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox size="small"/>}
                           label={<Typography variant="body2">Trial</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox size="small"/>}
                           label={<Typography variant="body2">Device</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox size="small"/>}
                           label={<Typography variant="body2">Immunization</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox checked size="small"/>}
                           label={<Typography variant="body2">Eligible for coupon</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox size="small"/>}
                           label={<Typography variant="body2">Flavor Rx</Typography>}
                        />
                     </Stack>
                  </Box>
               </Grid>
            </Grid>
         </Paper>

         {/* Tabs Section */}
         <Paper elevation={0} sx={{borderRadius: 2}}>
            <Tabs
               value={tabValue}
               onChange={handleTabChange}
               sx={{
                  borderBottom: 1,
                  borderColor: 'divider',
                  '& .MuiTab-root': {
                     minWidth: 'auto',
                     px: 3
                  }
               }}
            >
               <Tab label="General"/>
               <Tab label="Orders"/>
               <Tab label="UPCs"/>
               <Tab label="Plans"/>
               <Tab label="Usage"/>
               <Tab label="Analysis"/>
               <Tab label="Comments"/>
               <Tab label="Groups"/>
            </Tabs>

            {/* Tab Content */}
            <Box sx={{p: 3}}>
               {tabValue === 0 && (
                  <Grid container spacing={4}>
                     {/* Left Column - Price */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="subtitle2" sx={{mb: 2}}>
                           PRICE
                        </Typography>
                        <Grid container spacing={2}>
                           <Grid size={{xs: 12}}>
                              <Typography variant="caption" color="textSecondary">
                                 Pack Size
                              </Typography>
                              <Typography variant="body2">
                                 100
                              </Typography>
                           </Grid>

                           <Grid size={{xs: 4}}>
                              <Typography variant="caption" color="textSecondary">
                                 Purchase
                              </Typography>
                              <Typography variant="body2">
                                 $'0.00'
                              </Typography>
                           </Grid>

                           <Grid size={{xs: 4}}>
                              <Typography variant="caption" color="textSecondary">
                                 Selling
                              </Typography>
                              <Typography variant="body2">
                                 $'0.00'
                              </Typography>
                           </Grid>

                           <Grid size={{xs: 12}}>
                              <Grid container spacing={2} sx={{mt: 1}}>
                                 <Grid size={{xs: 4}}>
                                    <Typography variant="caption" color="textSecondary">
                                       User Cost 1
                                    </Typography>
                                    <Typography variant="body2">
                                       $88.00
                                    </Typography>
                                 </Grid>

                                 <Grid size={{xs: 4}}>
                                    <Typography variant="caption" color="textSecondary">
                                       User Cost 2
                                    </Typography>
                                    <Typography variant="body2">
                                       $120.00
                                    </Typography>
                                 </Grid>

                                 <Grid size={{xs: 4}}>
                                    <Typography variant="caption" color="textSecondary">
                                       User Cost 3
                                    </Typography>
                                    <Typography variant="body2">
                                       $113.40
                                    </Typography>
                                 </Grid>
                              </Grid>
                           </Grid>

                           <Grid size={{xs: 12}}>
                              <FormControlLabel
                                 control={<Checkbox size="small"/>}
                                 label={<Typography variant="body2">Only allow manual price change</Typography>}
                              />
                           </Grid>
                        </Grid>
                     </Grid>

                     {/* Right Column - Stock */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="subtitle2" sx={{mb: 2}}>
                           STOCK
                        </Typography>
                        <Grid container spacing={2}>
                           <Grid size={{xs: 12}}>
                              <Typography variant="caption" color="textSecondary">
                                 Default Vendor
                              </Typography>
                              <Box sx={{display: 'flex', alignItems: 'center'}}>
                                 <Typography variant="body2">
                                    {primaryManufacturer?.name || 'Not Set'}
                                 </Typography>
                                 <ExpandMoreIcon fontSize="small" sx={{ml: 1, color: '#aaa'}}/>
                              </Box>
                           </Grid>

                           <Grid size={{xs: 6}}>
                              <Typography variant="caption" color="textSecondary">
                                 Stock
                              </Typography>
                              <Box sx={{display: 'flex', alignItems: 'center'}}>
                                 <Typography variant="body2" sx={{mr: 2}}>
                                    {drug?.quantity}
                                 </Typography>
                                 <FormControlLabel
                                    control={<Checkbox size="small"/>}
                                    label={<Typography variant="body2">Disable Stock</Typography>}
                                 />
                              </Box>
                           </Grid>

                           <Grid size={{xs: 6}}>
                              <Typography variant="caption" color="textSecondary">
                                 Expiry Date
                              </Typography>
                              <Typography variant="body2">
                                 {new Date(drug?.expiryDate ?? '00/').toLocaleDateString()}
                              </Typography>
                           </Grid>

                           <Grid size={{xs: 6}}>
                              <Typography variant="caption" color="textSecondary">
                                 Min Qty
                              </Typography>
                              <Typography variant="body2">
                                 0
                              </Typography>
                           </Grid>

                           <Grid size={{xs: 6}}>
                              <Typography variant="caption" color="textSecondary">
                                 Max Qty
                              </Typography>
                              <Typography variant="body2">
                                 0
                              </Typography>
                           </Grid>
                        </Grid>
                     </Grid>
                  </Grid>
               )}

               {tabValue === 6 && (
                  <Box>
                     <Box sx={{display: 'flex', mb: 2}}>
                        <TextField
                           placeholder="Add comment"
                           variant="outlined"
                           size="small"
                           fullWidth
                           InputProps={{
                              startAdornment: (
                                 <InputAdornment position="start">
                                    <AddIcon fontSize="small"/>
                                 </InputAdornment>
                              ),
                           }}
                        />
                     </Box>

                     <Card variant="outlined" sx={{mb: 2}}>
                        <CardContent>
                           <Typography variant="body2">
                              Very popular, order more when re-stock.
                           </Typography>
                           <Typography variant="caption" color="textSecondary">
                              Jun 12, 2018
                           </Typography>
                        </CardContent>
                     </Card>

                     <Card variant="outlined">
                        <CardContent>
                           <Typography variant="body2">
                              Tablet form may differ.
                           </Typography>
                           <Typography variant="caption" color="textSecondary">
                              March 03, 2018
                           </Typography>
                        </CardContent>
                     </Card>
                  </Box>
               )}

               {(tabValue !== 0 && tabValue !== 6) && (
                  <Box sx={{py: 4, textAlign: 'center'}}>
                     <Typography variant="body2" color="textSecondary">
                        Select a tab to view content.
                     </Typography>
                  </Box>
               )}
            </Box>
         </Paper>
      </Box>
   );
};

export default DrugViewPage;