import * as React from 'react';
import Toolbar from '@mui/material/Toolbar';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import PrintIcon from '@mui/icons-material/Print';
import AddToQueueIcon from '@mui/icons-material/AddToQueue';
import AppPopover from '../elements/AppPopOver';

interface Props {
  maxLength: number;
  selectedLen: number;
  setPopoverEl: React.Dispatch<
    React.SetStateAction<Element | ((element: Element) => Element) | null>
  >;
  popoverEl: Element | ((element: Element) => Element) | null;
  handleExportClick: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
}

const ListToolbar = (props: Props) => {
  const { setPopoverEl, popoverEl, handleExportClick, maxLength, selectedLen } =
    props;

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        pt: 1,
      }}
    >
      <Typography
        sx={{ flex: '1 1 100%' }}
        variant="h6"
        id="tableTitle"
        component="div"
      >
        History
      </Typography>

      <ButtonGroup variant="outlined">
        <Button startIcon={<DeleteIcon />}>Delete</Button>
        <Button startIcon={<PrintIcon />}>Print</Button>
        <AppPopover
          horizontalTrans="left"
          verticalTrans="top"
          handleClose={() => setPopoverEl(null)}
          anchorEl={popoverEl}
          trigger={
            <Button
              variant="outlined"
              sx={{ borderRadius: 0 }}
              onClick={handleExportClick}
              startIcon={<SaveAltIcon />}
            >
              Export
            </Button>
          }
        >
          {' '}
          <List component="div" disablePadding aria-label="filters">
            <ListItem button>
              <ListItemText primary="PDF" />
            </ListItem>
            <ListItem button>
              <ListItemText primary="CSV" />
            </ListItem>
            <ListItem button>
              <ListItemText primary="Excel" />
            </ListItem>
          </List>
        </AppPopover>

        <Button
          disabled={
            !(
              (maxLength > 0 && selectedLen === maxLength) ||
              (selectedLen > 0 && selectedLen < maxLength)
            )
          }
          href="/dispensing/quotation/q"
          startIcon={<AddToQueueIcon />}
        >
          Dispense
        </Button>
      </ButtonGroup>
    </Toolbar>
  );
};

export default ListToolbar;
