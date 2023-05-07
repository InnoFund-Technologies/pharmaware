import React from 'react';
import {
  Box,
  Button,
  Divider,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import constants from '../redux/constants';
import {
  DataList,
  DateInput,
  MetricInput,
  RadioButtons,
} from '../common/CustomInput';
import StyledTextArea from '../common/StyledTextArea';
import Section from '../containers/Section';
import { useDisplay } from '../context/DisplayProvider';

const AddProduct = () => {
  const { handleModal } = useDisplay();

  const handleSubmint = (event: React.FormEvent) => {
    event.preventDefault();
    handleModal({
      show: 'noty.alert',
      data: {
        severity: navigator.onLine ? 'success' : 'error',
        message: `Saved!`,
      },
    });
  };

  return (
    <Section component="form" onSubmit={handleSubmint}>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item xs={7}>
          <Typography variant="h5" component="div">
            Add New Product
          </Typography>
        </Grid>
        <Grid item container xs={5} justifyContent="flex-end">
          <div>
            <Button
              type="submit"
              startIcon={<Save />}
              variant="contained"
              color="primary"
            >
              Save Product
            </Button>
          </div>
        </Grid>
      </Grid>
      <Box my={3}>
        <Divider />
      </Box>

      <Grid container alignItems="center" spacing={3}>
        <Grid item xs={2}>
          <TextField
            fullWidth
            variant="outlined"
            id="product_code"
            label="Code"
            value="542"
            size="small"
            disabled
          />
        </Grid>
        <Grid item xs={5}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_name"
            label="Product name"
          />
        </Grid>
        <Grid item xs={5}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_gname"
            label="Generic name"
          />
        </Grid>
        <Grid item xs={4} lg={3}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_qrcode"
            label="Bar/QR code"
          />
        </Grid>
        <Grid item xs={4} lg={3}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_brand"
            label="Brand"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_bNum"
            label="Batch number"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <DataList
            size="small"
            variant="outlined"
            id="product_dept"
            autoSelect
            options={constants.drug.dept}
            label="Department"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <DataList
            size="small"
            variant="outlined"
            id="product_category"
            autoSelect
            options={[
              'Stimulants',
              'Inhalants',
              'Cannabinoids',
              'Depressants',
              'Opioids',
              'Steroids',
              'Hallucinogens',
              'Prescription drugs',
            ]}
            label="Category"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <DataList
            size="small"
            variant="outlined"
            id="product_form"
            autoSelect
            options={constants.drug.forms}
            label="Form"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <MetricInput
            variant="outlined"
            fullWidth
            id="product_str"
            size="small"
            label="Strength"
            adornment="MG"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <TextField
            fullWidth
            type="number"
            variant="outlined"
            size="small"
            id="product_unit"
            label="Pack size"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <TextField
            fullWidth
            type="number"
            variant="outlined"
            size="small"
            id="product_numpacks"
            label="Number of packs"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <TextField
            fullWidth
            type="number"
            variant="outlined"
            size="small"
            id="product_loose"
            label="Loose quantity"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <DateInput
            id="product_exp_date"
            variant="dialog"
            sx={{ width: '100%' }}
            size="small"
            inputVariant="outlined"
            label="Expiry date"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <DataList
            size="small"
            id="product_category"
            variant="outlined"
            autoSelect
            options={constants.drug.categories.sort()}
            label="Category"
          />
        </Grid>
        <Grid item xs={4} lg={4}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_manufacturer"
            label="Manufacturer"
          />
        </Grid>
        <Grid item xs={4} lg={2}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_manufacturer"
            label="Manufacturer price"
          />
        </Grid>{' '}
        <Grid item xs={4} lg={2}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            id="product_supplier_price"
            label="Supplier price"
          />
        </Grid>
        <Grid item xs={4} lg={3}>
          <RadioButtons
            options={['Active', 'Inactive']}
            value="Active"
            label="Status"
            row
            labelPlacement="end"
          />
        </Grid>
        <Grid item xs={12} lg={9}>
          <StyledTextArea
            aria-label="minimum height"
            minRows={2}
            cols={13}
            id="product_remarks"
            placeholder="Remarks"
          />
        </Grid>
      </Grid>
      <Box pt={4}>
        <Table className="border">
          <TableHead>
            <TableRow>
              <TableCell>Sell Price</TableCell>
              <TableCell>Supplier Price</TableCell>
              <TableCell>VAT</TableCell>
              <TableCell>Tax</TableCell>
              <TableCell>Supplier</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>
                <TextField fullWidth size="small" variant="outlined" />
              </TableCell>
              <TableCell>
                <TextField fullWidth size="small" variant="outlined" />
              </TableCell>
              <TableCell>
                <MetricInput
                  fullWidth
                  variant="outlined"
                  size="small"
                  id="product_vat"
                  label="VAT"
                  adornment="%"
                />
              </TableCell>
              <TableCell width={170}>
                <DataList
                  variant="outlined"
                  size="small"
                  id="product_dept"
                  autoSelect
                  options={constants.drug.dept}
                />
              </TableCell>
              <TableCell width={200}>
                <DataList
                  variant="outlined"
                  size="small"
                  id="product_dept"
                  autoSelect
                  options={constants.drug.dept}
                />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Box>
    </Section>
  );
};

export default AddProduct;
