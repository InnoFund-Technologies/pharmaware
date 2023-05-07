import * as React from 'react';
import { Box, Divider, Stack, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import TableSearchBar from '../../common/TableSearchBar';

const Header = (props) => {
  const { searchFunc, header, children, my, divider, ...other } = props;

  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        mb={3}
      >
        <Typography
          sx={{ textTransform: 'inherit' }}
          variant="h5"
          id="transactions"
          component="div"
        >
          {header}
        </Typography>
        <Box width={422} textAlign="right">
          {children ||
            (searchFunc && (
              <TableSearchBar
                {...other}
                onChange={searchFunc}
                name="transaction-search"
              />
            ))}
        </Box>
      </Stack>
      {divider && <Divider sx={{ my }} />}
    </Box>
  );
};

Header.defaultProps = {
  children: undefined,
  divider: false,
  my: 2,
  searchFunc: false,
};

Header.propTypes = {
  searchFunc: PropTypes.oneOfType([PropTypes.func, PropTypes.bool]),
  header: PropTypes.string.isRequired,
  divider: PropTypes.bool,
  my: PropTypes.number,
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.array]),
};

export default Header;
