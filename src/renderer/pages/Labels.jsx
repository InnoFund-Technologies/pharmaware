import * as React from 'react';
import { useSelector } from 'react-redux';
import { Add, Print, SaveAlt } from '@mui/icons-material';
import {
  Box,
  Button,
  ButtonGroup,
  List,
  ListItem,
  ListItemText,
  Typography,
} from '@mui/material';
import Section from '../containers/Section';
import preferences from '../json/preferences.json';
import AppPopover from '../components/elements/AppPopOver';
import Header from '../components/header/Header';
import LabelTable from '../components/labels/LabelTable';
import { handleTableSearchFunc } from '../common/Methods';
import LabelConfig from '../components/labels/LabelConfig';
import { useDisplay } from '../context/DisplayProvider';

export const Labels = () => {
  const [popoverEl, setPopoverEl] = React.useState(null);
  const [selected, setSelected] = React.useState([]);
  const drugs = useSelector((state) => state.drugs);
  const { handleModal } = useDisplay();

  const handleExportClick = (event) => setPopoverEl(event.currentTarget);

  const handleSelected = (d) => setSelected(d);
  const handleLabelPrint = () => {
    if (selected.length > 1) {
      handleModal({
        show: 'modal',
        open: true,
        sx: {
          p: 3,
          overflowY: 'auto',
        },
        data: {
          children: (
            <>
              <Typography variant="h6">Label Configuration</Typography>
              <LabelConfig
                drugs={[
                  ...selected.map((code) =>
                    drugs.filter((drug) => drug.code === code)
                  ),
                ].flat(1)}
              />
            </>
          ),
        },
      });
    } else {
      handleModal({
        show: 'notification',
        open: true,
        data: {
          severity: 'warning',
          message: 'Plese select labels to print!',
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'right',
          },
        },
      });
    }
  };

  return (
    <Section>
      <Header
        searchFunc={handleTableSearchFunc('labels_table')}
        header="Labels"
      />
      <Box display="flex" justifyContent="between">
        <ButtonGroup variant="outlined">
          <Button startIcon={<Add />}>New Label</Button>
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
                startIcon={<SaveAlt />}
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
          <Button startIcon={<Print />} onClick={handleLabelPrint}>
            Print
          </Button>
        </ButtonGroup>
      </Box>
      <LabelTable
        dense={preferences.densePadding}
        handleSelected={handleSelected}
        selected={selected}
        setSelected={setSelected}
        drugs={drugs}
      />
    </Section>
  );
};

export default Labels;
