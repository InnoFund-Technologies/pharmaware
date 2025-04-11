import {Box, Button, Typography} from '@mui/material';
import {blue, grey} from '@mui/material/colors';

interface Props {
   isNewDrug: boolean;
   tradeName?: string;
   modifiedFields: Set<string>;
   isStrengthsModified: boolean;
   isPricesModified: boolean;
   onCancel: () => void;
}

export default function DrugHeader(
   {
      isNewDrug,
      tradeName,
      modifiedFields,
      isStrengthsModified,
      isPricesModified,
      onCancel,
   }: Props) {
   return (
      <Box sx={{display: 'flex', alignItems: 'flex-start', mb: 2}}>
         <Box
            sx={{
               borderLeft: `4px solid ${!isNewDrug && modifiedFields.size > 0 ? blue[600] : grey[600]}`,
               pl: 2,
               flexGrow: 1,
            }}
         >
            <Typography variant="h5" sx={{fontWeight: 500}}>
               {isNewDrug ? 'Add New Drug' : `Edit Drug: ${tradeName}`}
            </Typography>
            {!isNewDrug && (modifiedFields.size > 0 || isStrengthsModified || isPricesModified) && (
               <Typography variant="body2" color="text.secondary">
                  {modifiedFields.size + (isStrengthsModified ? 1 : 0) + (isPricesModified ? 1 : 0)} field(s) modified
               </Typography>
            )}
         </Box>
         <Box sx={{textAlign: 'right'}}>
            <Box sx={{display: 'flex', gap: 2, mb: 2}}>
               <Button variant="outlined" color="inherit" onClick={onCancel}>
                  Cancel
               </Button>
               <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  disabled={!isNewDrug && modifiedFields.size === 0 && !isStrengthsModified && !isPricesModified}
               >
                  {isNewDrug ? 'Create drug' : 'Update drug'}
               </Button>
            </Box>
         </Box>
      </Box>
   );
}