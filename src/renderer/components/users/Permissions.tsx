import * as React from 'react';
// import PropTypes from 'prop-types';
import { Box, Divider, Grid } from '@mui/material';
import Paper from '@mui/material/Paper';
import { CheckBox } from '../../common/CustomInput';

interface PermissionsType {
  [key: string]: string[];
}

const permissions: PermissionsType = {
  entries: [
    'add new product',
    'new supplier',
    'new customer',
    'Define tax method',
  ],
  management: [
    'manage product',
    'manage supplier',
    'manage customer',
    'manage purchase order',
    'manage tax method',
    'manage expense vouchers',
  ],
  app_setting: [
    'view master setting',
    'update general setting',
    'app logo',
    'product defaults',
    'set inventory impects',
    'pos configuration',
  ],
  reports: [
    'view reports',
    'inventory alerts',
    'generate reports',
    'save report',
    'view saved reports',
  ],
  finacial_charts: [
    'sales chats',
    'refunded charts',
    'expense charts',
    'purchases charts',
    'taxes charts',
  ],
  pos: ['can sale', 'can refund', 'cycle count'],
  users: ['create new user', 'user management', 'manage permissions'],
};

const Permissions = () => {
  const [selected, setSelected] = React.useState<PermissionsType>({
    entries: [],
    management: [],
    app_setting: [],
    reports: [],
    finacial_charts: [],
    pos: [],
    users: [],
  });

  const handleSelectAllClick =
    (card: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
        const newSelecteds = permissions[card].map((n) => n);

        return setSelected({ ...selected, [card]: newSelecteds });
      }
      return setSelected({ ...selected, [card]: [] });
    };

  const handleClick = (card: keyof PermissionsType, opt: string) => () => {
    const selectedIndex = selected[card].indexOf(opt);
    let newSelected: string[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected[card], opt);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected[card].slice(1));
    } else if (selectedIndex === selected[card].length - 1) {
      newSelected = newSelected.concat(selected[card].slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected[card].slice(0, selectedIndex),
        selected[card].slice(selectedIndex + 1)
      );
    }

    return setSelected({ ...selected, [card]: newSelected });
  };

  const isSelected = (card: keyof PermissionsType, opt: string) =>
    selected[card] ? selected[card].indexOf(opt) !== -1 : null;

  const numSelected = (card: keyof PermissionsType) =>
    selected[card] ? selected[card].length : 0;

  return (
    <Box pt={3}>
      <Grid container spacing={2}>
        {Object.keys(permissions).map((header) => (
          <Grid item xs={4} lg={3} key={header}>
            <Paper
              sx={{
                boxShadow: 3,
                height: 350,
                textTransform: 'capitalize',
              }}
            >
              <Box sx={{ px: 3, py: 1 }}>
                <CheckBox
                  disableTouchRipple
                  onClick={handleSelectAllClick(header)}
                  checked={
                    permissions[header].length > 0 &&
                    numSelected(header) === permissions[header].length
                  }
                  indeterminate={
                    numSelected(header) > 0 &&
                    numSelected(header) < permissions[header].length
                  }
                  disableFocusRipple
                  color="primary"
                  disableRipple
                  label={header.replace('_', ' ')}
                />
              </Box>
              <Divider />
              <Box px={3}>
                {permissions[header].map((opt) => {
                  const isItemSelected = isSelected(header, opt);
                  return (
                    <Box key={opt}>
                      <CheckBox
                        onClick={handleClick(header, opt)}
                        checked={isItemSelected}
                        disableTouchRipple
                        disableFocusRipple
                        id={opt}
                        color="primary"
                        disableRipple
                        label={opt}
                      />
                    </Box>
                  );
                })}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

Permissions.propTypes = {};
export default Permissions;
