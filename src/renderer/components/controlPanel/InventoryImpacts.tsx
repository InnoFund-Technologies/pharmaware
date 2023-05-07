import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Button,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import { ArrowDropDown } from '@mui/icons-material';
import { DataList } from '../../common/CustomInput';
import AppPopover from '../elements/AppPopOver';
import Header from '../header/Header';

const options = [
  {
    text: 'Import New Products',
  },
  {
    text: 'Update Existing Product',
  },
  { text: 'Export Products' },
];

interface Props {
  btnText: string;
}

const PopOver = ({ btnText }: Props) => {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const toggleElements = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(!open);
  };

  return (
    <AppPopover
      horizontalTrans="left"
      verticalTrans="top"
      handleClose={() => setAnchorEl(null)}
      anchorEl={anchorEl}
      trigger={
        <Button
          className="border mx-3"
          variant="outlined"
          endIcon={<ArrowDropDown />}
          onClick={toggleElements}
        >
          {btnText}
        </Button>
      }
    >
      <List>
        {options.map((opt, index) => {
          const ListItemKey = `ListItemKey-${index}`;
          return (
            <ListItemButton key={ListItemKey}>
              <ListItemText className="text-sentence-case" primary={opt.text} />
            </ListItemButton>
          );
        })}
      </List>
    </AppPopover>
  );
};
PopOver.propTypes = {
  btnText: PropTypes.string.isRequired,
};
const InventoryImpacts = () => (
  <>
    <Header header="Inventory" />
    <PopOver btnText="Manage Bulk" />
    <Divider sx={{ my: 3 }} />
    <Grid container spacing={3}>
      <Grid item xs={6} lg={4}>
        <DataList
          label="Dead Level"
          id="dead_level"
          options={['5', '10', '20']}
          className="pr-2"
          variant="outlined"
        />
      </Grid>
      <Grid item xs={6} lg={4}>
        <DataList
          label="Low"
          id="low_level"
          options={['5', '10', '20']}
          variant="outlined"
        />
      </Grid>
      <Grid item xs={6} lg={4}>
        <DataList
          label="Minimun Label Qty"
          className="pr-2"
          options={['5', '10', '20']}
          id="min_label_qty"
          variant="outlined"
        />
      </Grid>
    </Grid>
  </>
);

export default InventoryImpacts;
