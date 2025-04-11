import * as React from 'react';
import {
   Box,
   Button,
   Card,
   CardContent,
   Checkbox,
   FormControlLabel,
   Grid,
   Paper,
   Stack,
   Tab,
   Tabs,
   Typography
} from '@mui/material';
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {fetchDrug, updateDrug} from "@redux/slices/drugs/drugSlice";
import Chip from "@mui/material/Chip";

interface Props {
   drugId: number;
   setIsEdit: (isEdit: boolean) => void;
}

const DrugViewPage = (props: Props) => {
   const [tabValue, setTabValue] = React.useState(0);
   const dispatch = useAppDispatch();
   const {drugId, setIsEdit} = props;
   const [loading, setLoading] = React.useState(false);
   const {drug} = useAppSelector((state) => state.drug)
   const [deactivated, setDeactivated] = React.useState(!drug?.isActive);
   const handleTabChange = (_: unknown, newValue: React.SetStateAction<number>) => {
      setTabValue(newValue);
   };

   React.useEffect(() => {
      if (drugId === drug?.id) return;
      dispatch(fetchDrug(drugId))
   }, [drugId])

   // Format the date for display
   const formatDate = (dateString?: string | Date) => {
      if (!dateString) return 'Not specified';
      try {
         return new Date(dateString).toLocaleDateString();
      } catch (e) {
         return 'Invalid date';
      }
   };

   // Handle edit button click
   const handleEdit = () => {
      setIsEdit(true);
   };

   // Handle deactivate button click
   const handleDeactivate = async () => {
      setLoading(true);
      try {
         const update = await dispatch(updateDrug({
            id: drugId,
            isActive: false
         })).unwrap();
         setDeactivated(!update.isActive)
      } finally {
         setLoading(false);
      }
   };

   return (
      <Box>
         {/* Drug Header with Action Buttons */}
         <Box sx={{display: 'flex', alignItems: 'flex-start', mb: 2}}>
            <Box sx={{borderLeft: '4px solid #f06060', pl: 2, flexGrow: 1}}>
               <Typography variant="h5" sx={{fontWeight: 500}}>
                  {drug?.tradeName}
               </Typography>
            </Box>
            <Box sx={{textAlign: 'right'}}>
               <Box sx={{display: 'flex', gap: 2, mb: 2}}>
                  <Button
                     variant="outlined"
                     color="primary"
                     onClick={handleEdit}
                  >
                     Edit
                  </Button>
                  <Button
                     variant="outlined"
                     color="error"
                     loading={loading}
                     disabled={deactivated}
                     onClick={handleDeactivate}
                  >
                     Deactivate{deactivated ? 'd' : ''}
                  </Button>
               </Box>
            </Box>
         </Box>

         <Grid container spacing={4}>
            {/* Left Column */}
            <Grid size={{xs: 12, md: 9}}>
               <Grid container spacing={3}>
                  {/* Row 1 */}
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Generic Name
                     </Typography>
                     <Typography variant="body1">
                        {drug?.genericName}
                     </Typography>
                  </Grid>
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Strength
                     </Typography>
                     <Typography variant="body1">
                        {drug?.strength?.map((item, index) => (
                           <span key={item.id}>
                              {item.value}{item.unit?.name}
                              {drug.strength && (index < drug.strength.length - 1 ? ', ' : '')}
                           </span>
                        ))}
                     </Typography>
                  </Grid>

                  {/* Row 2 */}
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Category
                     </Typography>
                     <Typography variant="body1">
                        {drug?.category?.name || 'Not specified'}
                     </Typography>
                  </Grid>
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Form
                     </Typography>
                     <Typography variant="body1">
                        {drug?.forms?.map((form, index) => (
                           <span key={form.id}>
                              {form.name}
                              {drug.forms && (index < drug.forms?.length - 1 ? ', ' : '')}
                           </span>
                        ))}
                     </Typography>
                  </Grid>

                  {/* Row 3 */}
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Date Registered
                     </Typography>
                     <Typography variant="body1">
                        {formatDate(drug?.dateRegistered)}
                     </Typography>
                  </Grid>
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Expiry Date
                     </Typography>
                     <Typography variant="body1">
                        {formatDate(drug?.expiryDate)}
                     </Typography>
                  </Grid>

                  {/* Row 4 */}
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Form Description
                     </Typography>
                     <Typography variant="body1">
                        {drug?.forms?.[0]?.description || 'Not specified'}
                     </Typography>
                  </Grid>
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Manufacturer
                     </Typography>
                     <Typography variant="body1">
                        {drug?.manufacturers?.map((mfr, index) => (
                           <span key={mfr.id}>
                              {mfr.name}
                              {drug.manufacturers && (index < drug.manufacturers?.length - 1 ? ', ' : '')}
                           </span>
                        )) || 'Not specified'}
                     </Typography>
                  </Grid>

                  {/* Row 5 */}
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Applicant Name
                     </Typography>
                     <Typography variant="body1">
                        {drug?.applicantName || 'Not specified'}
                     </Typography>
                  </Grid>
                  <Grid size={{xs: 12, md: 6}}>
                     <Typography variant="body2" color="textSecondary">
                        Principal Name
                     </Typography>
                     <Typography variant="body1">
                        {drug?.principalName || 'Not specified'}
                     </Typography>
                  </Grid>

                  {/* Row 6 - Current Price */}
                  <Grid size={{xs: 12}}>
                     <Typography variant="body2" sx={{color: '#999', fontWeight: 500, letterSpacing: 1}}>
                        CURRENT PRICING
                     </Typography>
                  </Grid>

                  {drug?.prices && drug.prices.length > 0 ? (
                     <Grid size={{xs: 12}}>
                        <Box sx={{border: '1px solid #eee', borderRadius: 1, p: 2}}>
                           <Grid container spacing={2}>
                              <Grid size={{xs: 4}}>
                                 <Typography variant="body2" color="textSecondary">
                                    Cost Price
                                 </Typography>
                                 <Typography variant="body1">
                                    ${drug.prices[0].costPrice.toString()}
                                 </Typography>
                              </Grid>
                              <Grid size={{xs: 4}}>
                                 <Typography variant="body2" color="textSecondary">
                                    Selling Price
                                 </Typography>
                                 <Typography variant="body1">
                                    ${drug.prices[0].sellingPrice.toString()}
                                 </Typography>
                              </Grid>
                              <Grid size={{xs: 4}}>
                                 <Typography variant="body2" color="textSecondary">
                                    Effective Date
                                 </Typography>
                                 <Typography variant="body1">
                                    {formatDate(drug.prices[0].effectiveDate)}
                                 </Typography>
                              </Grid>
                           </Grid>
                        </Box>
                     </Grid>
                  ) : (
                     <Grid size={{xs: 12}}>
                        <Typography variant="body2" color="text.secondary">
                           No pricing information available
                        </Typography>
                     </Grid>
                  )}
               </Grid>
            </Grid>

            {/* Right Column */}
            <Grid size={{xs: 12, md: 3}}>
               <Box sx={{textAlign: 'right', mb: 4}}>
                  <Chip label={`REG: ${drug?.registrationNo}`}/>
               </Box>
               {/* Specifications */}
               <Box>
                  <Paper elevation={2} sx={{p: 2}}>
                     <Typography variant="subtitle2" sx={{mb: 1}}>
                        SPECIFICATIONS
                     </Typography>
                     <Stack direction={"column"}>
                        <FormControlLabel
                           control={<Checkbox checked={drug?.negativeDispense ?? false} readOnly size="small"/>}
                           label={<Typography variant="body2">Negative dispense</Typography>}
                        />
                        <FormControlLabel
                           control={<Checkbox checked={drug?.hasPrePacks ?? false} readOnly size="small"/>}
                           label={<Typography variant="body2">Dispense as pack</Typography>}
                        />

                        {/* Inventory Section */}
                        <Typography variant="body2" color="textSecondary" sx={{mt: 2}}>
                           Current Quantity
                        </Typography>
                        <Typography variant="body1">
                           {drug?.quantity?.toString() || '0'}
                        </Typography>
                     </Stack>
                  </Paper>
               </Box>
            </Grid>
         </Grid>

         {/* Tabs Section */}
         <Paper elevation={2} sx={{mt: 2}}>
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
               <Tab label="Forms"/>
               <Tab label="Strengths"/>
               <Tab label="Prices"/>
               <Tab label="Manufacturers"/>
               <Tab label="Usage"/>
               <Tab label="Prescriptions"/>
               <Tab label="Sales"/>
            </Tabs>

            {/* Tab Content */}
            <Box sx={{p: 3}}>
               {tabValue === 0 && (
                  <Grid container spacing={4}>
                     {/* General Tab Content */}
                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="subtitle2" sx={{mb: 2}}>
                           CATEGORY DETAILS
                        </Typography>
                        <Grid container spacing={2}>
                           <Grid size={{xs: 12}}>
                              <Typography variant="body2" color="textSecondary">
                                 Category Code
                              </Typography>
                              <Typography variant="body1">
                                 {drug?.category?.code || 'Not specified'}
                              </Typography>
                           </Grid>

                           <Grid size={{xs: 12}}>
                              <Typography variant="body2" color="textSecondary">
                                 Category Description
                              </Typography>
                              <Typography variant="body1">
                                 {drug?.category?.description || 'Not specified'}
                              </Typography>
                           </Grid>
                        </Grid>
                     </Grid>

                     <Grid size={{xs: 12, md: 6}}>
                        <Typography variant="subtitle2" sx={{mb: 2}}>
                           STOCK
                        </Typography>
                        <Grid container spacing={2}>
                           <Grid size={{xs: 12}}>
                              <Typography variant="body2" color="textSecondary">
                                 Current Quantity
                              </Typography>
                              <Typography variant="body1">
                                 {drug?.quantity?.toString() || '0'}
                              </Typography>
                           </Grid>
                        </Grid>
                     </Grid>
                  </Grid>
               )}

               {tabValue === 1 && (
                  <Box>
                     <Typography variant="subtitle2" sx={{mb: 2}}>
                        AVAILABLE FORMS
                     </Typography>

                     {drug?.forms && drug.forms.length > 0 ? (
                        drug.forms.map((form) => (
                           <Card variant="outlined" sx={{mb: 2}} key={form.id}>
                              <CardContent>
                                 <Grid container spacing={2}>
                                    <Grid size={{xs: 4}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Form Code
                                       </Typography>
                                       <Typography variant="body1">
                                          {form.code}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 4}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Name
                                       </Typography>
                                       <Typography variant="body1">
                                          {form.name}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 4}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Category
                                       </Typography>
                                       <Typography variant="body1">
                                          {form.category}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 12}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Description
                                       </Typography>
                                       <Typography variant="body1">
                                          {form.description}
                                       </Typography>
                                    </Grid>
                                 </Grid>
                              </CardContent>
                           </Card>
                        ))
                     ) : (
                        <Typography variant="body2" color="text.secondary">
                           No forms available for this drug
                        </Typography>
                     )}
                  </Box>
               )}

               {tabValue === 2 && (
                  <Box>
                     <Typography variant="subtitle2" sx={{mb: 2}}>
                        STRENGTH INFORMATION
                     </Typography>

                     {drug?.strength && drug.strength.length > 0 ? (
                        drug.strength.map((item) => (
                           <Card variant="outlined" sx={{mb: 2}} key={item.id}>
                              <CardContent>
                                 <Grid container spacing={2}>
                                    <Grid size={{xs: 4}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Value
                                       </Typography>
                                       <Typography variant="body1">
                                          {item.value}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 4}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Unit
                                       </Typography>
                                       <Typography variant="body1">
                                          {item.unit?.name}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 4}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Primary
                                       </Typography>
                                       <Typography variant="body1">
                                          {item.isPrimary ? 'Yes' : 'No'}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 12}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Description
                                       </Typography>
                                       <Typography variant="body1">
                                          {item.description || 'Not specified'}
                                       </Typography>
                                    </Grid>
                                 </Grid>
                              </CardContent>
                           </Card>
                        ))
                     ) : (
                        <Typography variant="body2" color="text.secondary">
                           No strength information available
                        </Typography>
                     )}
                  </Box>
               )}

               {tabValue === 3 && (
                  <Box>
                     <Typography variant="subtitle2" sx={{mb: 2}}>
                        PRICE HISTORY
                     </Typography>

                     {drug?.prices && drug.prices.length > 0 ? (
                        drug.prices.map((price) => (
                           <Card variant="outlined" sx={{mb: 2}} key={price.id}>
                              <CardContent>
                                 <Grid container spacing={2}>
                                    <Grid size={{xs: 3}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Cost Price
                                       </Typography>
                                       <Typography variant="body1">
                                          ${price.costPrice.toString()}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 3}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Selling Price
                                       </Typography>
                                       <Typography variant="body1">
                                          ${price.sellingPrice.toString()}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 3}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Effective Date
                                       </Typography>
                                       <Typography variant="body1">
                                          {formatDate(price.effectiveDate)}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 3}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Manufacturer
                                       </Typography>
                                       <Typography variant="body1">
                                          {price.manufacturer?.name || 'Not specified'}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Form
                                       </Typography>
                                       <Typography variant="body1">
                                          {price.form?.name || 'All forms'}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <Typography variant="body2" color="textSecondary">
                                          Strength
                                       </Typography>
                                       <Typography variant="body1">
                                          {price.strength ? `${price.strength.value} ${price.strength.unit?.name}` : 'All strengths'}
                                       </Typography>
                                    </Grid>
                                 </Grid>
                              </CardContent>
                           </Card>
                        ))
                     ) : (
                        <Typography variant="body2" color="text.secondary">
                           No price history available
                        </Typography>
                     )}
                  </Box>
               )}

               {tabValue === 4 && (
                  <Box>
                     <Typography variant="subtitle2" sx={{mb: 2}}>
                        MANUFACTURERS
                     </Typography>

                     {drug?.manufacturers && drug.manufacturers.length > 0 ? (
                        drug.manufacturers.map((manufacturer) => (
                           <Card variant="outlined" sx={{mb: 2}} key={manufacturer.id}>
                              <CardContent>
                                 <Typography variant="body1">
                                    {manufacturer.name}
                                 </Typography>
                              </CardContent>
                           </Card>
                        ))
                     ) : (
                        <Typography variant="body2" color="text.secondary">
                           No manufacturers specified
                        </Typography>
                     )}
                  </Box>
               )}

               {(tabValue > 4) && (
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