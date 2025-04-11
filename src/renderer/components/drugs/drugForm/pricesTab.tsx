import { Box, Button, Card, CardContent, Grid, TextField, Typography, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { IDrug, IDrugPrice, IDrugStrength, IUnit } from '@src/types';
import FormsPicker from '@components/drugs/formsPicker';
import ManufacturerPicker from '@components/drugs/manufacturerPicker';
import dayjs from 'dayjs';

interface Props {
   prices: IDrugPrice[];
   setPrices: (prices: IDrugPrice[]) => void;
   strengths: IDrugStrength[];
   units: IUnit[];
   formData: IDrug | null;
   drug: Partial<IDrug> | null;
}

export function PricesTab({ prices, setPrices, strengths, units, formData, drug }: Props) {
   const addPrice = () => {
      const newPrice: IDrugPrice = {
         costPrice: 0,
         id: -1,
         sellingPrice: 0,
         strengthId: null,
         formId: null,
         effectiveDate: new Date(),
         manufacturerId: null,
      };
      setPrices([...prices, newPrice]);
   };

   const removePrice = (index: number) => {
      setPrices(prices.filter((_, i) => i !== index));
   };

   const handlePriceChange = (index: number, field: string, value: string | number | dayjs.Dayjs | null) => {
      const updatedPrices = [...prices];
      updatedPrices[index] = {
         ...updatedPrices[index],
         [field]: ['costPrice', 'sellingPrice'].includes(field) ? parseFloat(value as string) : value,
      };
      setPrices(updatedPrices);
   };

   return (
      <Box>
         <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="subtitle2">PRICE INFORMATION</Typography>
            <Button variant="outlined" size="small" onClick={addPrice}>
               Add Price
            </Button>
         </Box>
         {prices.map((price, index) => (
            <Card variant="outlined" sx={{ mb: 2 }} key={index}>
               <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                     <Button variant="text" color="error" size="small" onClick={() => removePrice(index)}>
                        Remove
                     </Button>
                  </Box>
                  <Grid container spacing={2}>
                     <Grid size={{ xs: 6 }}>
                        <TextField
                           fullWidth
                           type="number"
                           label="Cost Price"
                           value={price.costPrice}
                           onChange={(e) => handlePriceChange(index, 'costPrice', e.target.value)}
                        />
                     </Grid>
                     <Grid size={{ xs: 6 }}>
                        <TextField
                           fullWidth
                           type="number"
                           label="Selling Price"
                           value={price.sellingPrice}
                           onChange={(e) => handlePriceChange(index, 'sellingPrice', e.target.value)}
                        />
                     </Grid>
                     <Grid size={{ xs: 6 }}>
                        <FormControl fullWidth>
                           <InputLabel>Strength</InputLabel>
                           <Select
                              value={price.strengthId || ''}
                              onChange={(e) => handlePriceChange(index, 'strengthId', e.target.value || null)}
                              label="Strength"
                           >
                              <MenuItem value="">
                                 <em>All Strengths</em>
                              </MenuItem>
                              {strengths.map((strength, idx) => (
                                 <MenuItem key={idx} value={idx}>
                                    {strength.value} {units?.find((u) => u.id === strength.unitId)?.name}
                                 </MenuItem>
                              ))}
                           </Select>
                        </FormControl>
                     </Grid>
                     <Grid size={{ xs: 6 }}>
                        <FormsPicker
                           value={formData?.forms}
                           onChange={(form) =>
                              handlePriceChange(index, 'formId', form && form.length > 0 ? form[0].id : null)
                           }
                        />
                     </Grid>
                     <Grid size={{ xs: 6 }}>
                        <DatePicker
                           label="Effective Date"
                           value={dayjs(price.effectiveDate)}
                           onChange={(date) => handlePriceChange(index, 'effectiveDate', date)}
                           slotProps={{ textField: { fullWidth: true } }}
                        />
                     </Grid>
                     <Grid size={{ xs: 6 }}>
                        <ManufacturerPicker
                           value={drug?.manufacturers}
                           onChange={(manufacturer) => {
                              const manufacturerId = manufacturer && manufacturer.length > 0 ? manufacturer[0].id : null;
                              handlePriceChange(index, 'manufacturerId', manufacturerId);
                           }}
                        />
                     </Grid>
                  </Grid>
               </CardContent>
            </Card>
         ))}
         {prices.length === 0 && (
            <Typography variant="body2" color="text.secondary">
               No prices added yet. Click "Add Price" to add one.
            </Typography>
         )}
      </Box>
   );
}