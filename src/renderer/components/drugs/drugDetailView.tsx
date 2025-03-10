import {Box, Card, CardContent, Chip, Divider, Grid2, Paper, Typography} from "@mui/material";
import * as React from 'react';
import {styled} from '@mui/material/styles';
import {IDrug, IDrugCategory, IDrugForm, IDrugStrength, IManufacturer} from "@src/types";

// Styled components
const LabelTypography = styled(Typography)(({theme}) => ({
   color: theme.palette.text.secondary,
   fontSize: '0.875rem',
}));

const ValueTypography = styled(Typography)(({theme}) => ({
   color: theme.palette.text.primary,
   fontWeight: 500,
}));

const StatusChip = styled(Chip)(({theme}) => ({
   borderRadius: 4,
   fontWeight: 600,
   fontSize: '0.75rem',
   padding: theme.spacing(0.5, 0),
}));

interface InfoItemProps {
   label: string;
   value: React.ReactNode;
}

const InfoItem: React.FC<InfoItemProps> = ({label, value}) => (
   <Box sx={{mb: 1.5}}>
      <LabelTypography>{label}:</LabelTypography>
      <ValueTypography>{value}</ValueTypography>
   </Box>
);

interface DrugDetailViewProps {
   drug: IDrug & {
      strength: IDrugStrength[];
      forms: IDrugForm[];
      categories: IDrugCategory[];
      manufacturers: IManufacturer[];
   };
}

export default function DrugDetailView({drug}: DrugDetailViewProps) {
   // Format dates
   const formatDate = (date: Date) => {
      return new Date(date).toLocaleDateString('en-US', {
         year: 'numeric',
         month: 'short',
         day: 'numeric'
      });
   };

   // Get primary strength (if exists)
   // const primaryStrength = drug.strength.find(s => s.isPrimary);
   // const strengthDisplay = primaryStrength
   //    ? `${primaryStrength.value}${primaryStrength.unit.name}`
   //    : drug.strength.length > 0
   //       ? `${drug.strength[0].value}${drug.strength[0].unit.name}`
   //       : 'N/A';

   // Check if drug is expired
   const isExpired = new Date(drug.expiryDate) < new Date();

   return (
      <>
         <Paper elevation={0} sx={{p: 3, mb: 3, bgcolor: '#1e2945', color: 'white'}}>
            <Grid2 container spacing={2}>
               <Grid2 size={{xs: 6}}>
                  <Typography variant="h6" component="div" sx={{mb: 2}}>
                     Drug Information
                  </Typography>
                  <Typography variant="body2">
                     <Box component="span" sx={{mr: 1}}>
                        ID: {drug.id}
                     </Box>
                     <Box component="span" sx={{mr: 1}}>
                        Registration: {drug.registrationNo}
                     </Box>
                     <Box component="span">
                        QR Code: {drug.qrCode || 'N/A'}
                     </Box>
                  </Typography>
               </Grid2>
               <Grid2 size={{xs: 6}} sx={{textAlign: 'right'}}>
                  <Typography variant="body2">
                     Last Updated: {formatDate(drug.updatedAt)}
                  </Typography>
               </Grid2>
            </Grid2>
         </Paper>

         <Grid2 container spacing={3}>
            <Grid2 size={{xs: 12, md: 4}}>
               <Card variant="outlined" sx={{height: '100%'}}>
                  <CardContent>
                     <Typography variant="h6" gutterBottom>
                        Basic Information
                     </Typography>

                     <InfoItem label="Trade Name" value={drug.tradeName}/>
                     <InfoItem label="Generic Name" value={drug.genericName}/>
                     {/*<InfoItem label="Strength" value={strengthDisplay}/>*/}
                     <InfoItem label="Quantity" value={`${drug.quantity}`}/>

                     <Box sx={{mt: 2, mb: 2}}>
                        <LabelTypography>Status:</LabelTypography>
                        <StatusChip
                           label={isExpired ? "Expired" : "Active"}
                           color={isExpired ? "error" : "success"}
                           size="small"
                        />
                     </Box>

                     <Divider sx={{my: 2}}/>

                     <LabelTypography>Forms:</LabelTypography>
                     <Box sx={{mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1}}>
                        {drug.forms.map(form => (
                           <Chip key={form.id} label={form.form} size="small"/>
                        ))}
                        {drug.forms.length === 0 && <Typography variant="body2">No forms specified</Typography>}
                     </Box>

                     <Box sx={{mt: 2}}>
                        <LabelTypography>Categories:</LabelTypography>
                        <Box sx={{mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1}}>
                           {drug.categories.map(category => (
                              <Chip key={category.id} label={category.name} size="small"/>
                           ))}
                           {drug.categories.length === 0 &&
                               <Typography variant="body2">No categories specified</Typography>}
                        </Box>
                     </Box>
                  </CardContent>
               </Card>
            </Grid2>

            <Grid2 size={{xs: 12, md: 4}}>
               <Card variant="outlined" sx={{height: '100%'}}>
                  <CardContent>
                     <Typography variant="h6" gutterBottom>
                        Registration Details
                     </Typography>

                     <InfoItem label="Registration Number" value={drug.registrationNo}/>
                     <InfoItem label="Date Registered" value={formatDate(drug.dateRegistered)}/>
                     <InfoItem label="Expiry Date" value={formatDate(drug.expiryDate)}/>

                     <Divider sx={{my: 2}}/>

                     <Typography variant="h6" gutterBottom>
                        System Controls
                     </Typography>

                     <InfoItem
                        label="Negative Dispense"
                        value={drug.negativeDispense ? "Enabled" : "Disabled"}
                     />
                     <InfoItem
                        label="Has Pre-Packs"
                        value={drug.hasPrePacks ? "Yes" : "No"}
                     />

                     <Divider sx={{my: 2}}/>

                     <Typography variant="h6" gutterBottom>
                        Timestamps
                     </Typography>

                     <InfoItem label="Created At" value={formatDate(drug.createdAt)}/>
                     <InfoItem label="Last Updated" value={formatDate(drug.updatedAt)}/>
                  </CardContent>
               </Card>
            </Grid2>

            <Grid2 size={{xs: 12, md: 4}}>
               <Card variant="outlined" sx={{height: '100%'}}>
                  <CardContent>
                     <Typography variant="h6" gutterBottom>
                        Manufacturer Information
                     </Typography>

                     {drug.manufacturers.length > 0 ? (
                        drug.manufacturers.map((manufacturer, index) => (
                           <Box key={manufacturer.id} sx={{mb: index !== drug.manufacturers.length - 1 ? 2 : 0}}>
                              <InfoItem label="Manufacturer" value={manufacturer.name}/>
                              {index !== drug.manufacturers.length - 1 && <Divider sx={{my: 1}}/>}
                           </Box>
                        ))
                     ) : (
                        <Typography variant="body2">No manufacturers specified</Typography>
                     )}

                     <Divider sx={{my: 2}}/>

                     <Typography variant="h6" gutterBottom>
                        Additional Information
                     </Typography>

                     <InfoItem label="Applicant Name" value={drug.applicantName || 'N/A'}/>
                     <InfoItem label="Principal Name" value={drug.principalName || 'N/A'}/>

                     <Divider sx={{my: 2}}/>

                     <Typography variant="h6" gutterBottom>
                        Strength Details
                     </Typography>

                     {/*{drug.strength.length > 0 ? (*/}
                     {/*   drug.strength.map((str, index) => (*/}
                     {/*      <Box key={str.id} sx={{mb: index !== drug.strength.length - 1 ? 2 : 0}}>*/}
                     {/*         <InfoItem*/}
                     {/*            label={`Strength ${str.isPrimary ? '(Primary)' : ''}`}*/}
                     {/*            value={`${str.value}${str.unit.name}`}*/}
                     {/*         />*/}
                     {/*         {str.description && (*/}
                     {/*            <InfoItem label="Description" value={str.description}/>*/}
                     {/*         )}*/}
                     {/*         {index !== drug.strength.length - 1 && <Divider sx={{my: 1}}/>}*/}
                     {/*      </Box>*/}
                     {/*   ))*/}
                     {/*) : (*/}
                     {/*   <Typography variant="body2">No strength information available</Typography>*/}
                     {/*)}*/}
                  </CardContent>
               </Card>
            </Grid2>
         </Grid2>
      </>
   );
}