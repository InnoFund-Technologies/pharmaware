import * as React from 'react';
import PropTypes from 'prop-types';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

const AppPopover = ({
  anchorEl,
  handleClose,
  trigger,
  horizontalTrans,
  verticalTrans,
  children,
  className,
}) => {
  const transformOrigin = {
    vertical: verticalTrans,
    horizontal: horizontalTrans,
  };
  return (
    <>
      {trigger}
      <Popover
        id="app_popover"
        open={Boolean(anchorEl)}
        elevation={3}
        className={className}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 30,
          horizontal: 10,
        }}
        transformOrigin={transformOrigin}
      >
        <Typography component="div">{children}</Typography>
      </Popover>
    </>
  );
};
AppPopover.defaultProps = {
  horizontalTrans: 'right',
  verticalTrans: 'top',
  className: '',
  anchorEl: null,
};

AppPopover.propTypes = {
  anchorEl: PropTypes.oneOfType([PropTypes.object, PropTypes.element]),
  handleClose: PropTypes.func.isRequired,
  trigger: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.array,
    PropTypes.string,
  ]).isRequired,
  children: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.array,
    PropTypes.string,
  ]).isRequired,
  horizontalTrans: PropTypes.oneOf(['left', 'center', 'right']),
  verticalTrans: PropTypes.oneOf(['top', 'center', 'bottom']),
  className: PropTypes.string,
};
export default AppPopover;
