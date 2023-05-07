import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  ButtonGroup,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material';

import { Add, Delete, Save, SaveAlt, Update } from '@mui/icons-material';
import { DataList } from '../../common/CustomInput';
import AppPopover from '../elements/AppPopOver';
import Shift from './Shift';
import UserShift from './UserShift';

const UserManage = ({ handleModal, operator, activeUserId }) => {
  const [editMode, setEditMode] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);

  // ? toggles the popover with export types
  const handleExportClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const weekDays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const WorkShiftCell = ({ operators }) => {
    const shiftCase = [];
    const date = new Date();
    return operators[activeUserId].shifts.map((shift, index) => {
      shiftCase[index] = shift.shiftCase;
      const cellError = () => (
        <TableCell key={shift.shiftCase}>
          <Shift />
        </TableCell>
      );
      const cellSuccess = (shiftcase, shiftType) => (
        <TableCell key={shift.shiftCase}>
          <Shift shiftCase={shiftcase} shiftType={shiftType} />
        </TableCell>
      );
      if (shift.shiftCase !== 'absent' && index === date.getDay()) {
        return cellSuccess('now', 'Second Shift');
      }
      if (index > date.getDay()) {
        if (
          shift.shiftcase === 'done' ||
          shift.shiftcase === 'absent' ||
          shift.shiftcase === 'now'
        ) {
          return cellError();
        }
        return cellSuccess(shift.shiftcase, shift.shiftType);
      }
      if (
        (shiftCase.includes('pending') && shift.shiftCase === 'done') ||
        (shiftCase.includes('now') && shift.shiftCase === 'done')
      ) {
        return cellError();
      }
      return cellSuccess(shift.shiftCase, shift.shiftType);
    });
  };

  return (
    <Paper component="div" elevation={1}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        sx={{ p: 2 }}
      >
        <DataList
          style={{ minWidth: 250 }}
          rootStyles={{ height: 25 }}
          variant="outlined"
          placeholder="Selelect User"
          defaultValue={operator[activeUserId].name}
          options={operator.map(({ name }) => name)}
        />
        <Box>
          <ButtonGroup variant="outlined">
            <Button
              startIcon={<Add />}
              onClick={() =>
                handleModal({
                  show: 'modal',
                  title: 'New Shift',
                  data: {
                    open: true,
                    children: (
                      <UserShift
                        operator={operator}
                        user={[operator[activeUserId].name].join(' ')}
                      />
                    ),
                  },
                })
              }
            >
              Add Shift
            </Button>
            <AppPopover
              handleClose={() => setAnchorEl(null)}
              anchorEl={anchorEl}
              trigger={
                <Button
                  variant="outlined"
                  className="rounded-0 border-right-0"
                  onClick={handleExportClick}
                  startIcon={<SaveAlt />}
                >
                  Export
                </Button>
              }
            >
              <List component="div" disablePadding aria-label="filters">
                <ListItem button>
                  <ListItemText primary="PDF" />
                </ListItem>
                <ListItem button>
                  <ListItemText primary="CSV" />
                </ListItem>
                <Divider />
                <ListItem button>
                  <ListItemText primary="Excel" />
                </ListItem>
              </List>
            </AppPopover>
            <Button
              disabled={!!editMode}
              onClick={() => setEditMode(true)}
              startIcon={<Update />}
            >
              Update User
            </Button>
            <Button>Disable User</Button>
            <Button startIcon={<Delete />}>Delete User</Button>
            <Button
              disabled={!editMode}
              onClick={() => setEditMode(!editMode)}
              startIcon={<Save />}
            >
              Save
            </Button>
          </ButtonGroup>
        </Box>
      </Box>
      <Divider className="my-3" />
      <Grid container spacing={2} sx={{ p: 2 }}>
        <Grid item xs={8}>
          <TextField
            label="Full name"
            type="text"
            disabled={!editMode}
            className="form-control user-details"
            id="name"
            variant="outlined"
            placeholder="Full name"
            defaultValue={operator[activeUserId].name}
          />
        </Grid>

        <Grid item xs={4}>
          <DataList
            label="Designation"
            disabled={!editMode}
            className="user-details"
            variant="outlined"
            id="designation"
            placeholder="Designation"
            options={['admin', 'pharmacist', 'operator']}
          />
        </Grid>
      </Grid>
      <Divider className="my-3" />
      <Table>
        <TableHead>
          <TableRow>
            {weekDays.map((day) => (
              <TableCell key={day}>{day}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <WorkShiftCell operator={operator} />
          </TableRow>
        </TableBody>
      </Table>
    </Paper>
  );
};

UserManage.propTypes = {
  handleModal: PropTypes.func.isRequired,
  operator: PropTypes.string.isRequired,
  activeUserId: PropTypes.number.isRequired,
};

export default UserManage;
