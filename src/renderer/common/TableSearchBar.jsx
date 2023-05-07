import * as React from 'react';
import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';

const PREFIX = 'TableSearchBar';
const classes = {
   root: `${PREFIX}-root`,
   inputMouseEvents: `${PREFIX}-inputMouseEvents`,
   iconButton: `${PREFIX}-iconButton`,
   input: `${PREFIX}-input`,
};

const Root = styled(Paper)(({ theme }) => ({
   [`&.${classes.root}`]: {
      padding: '2px 0.5rem',
      display: 'flex',
      minWidth: '100%',
      alignItems: 'center',
      backgroundColor: 'transparent',
      border: `1px solid ${
         theme.palette.mode === 'light'
            ? 'rgba(0, 0, 0, 0.87)'
            : 'rgb(255, 255, 255, 25%)'
      }`,
      '&:hover': {
         border: `1px solid ${
            theme.palette.mode === 'light'
               ? 'rgba(0, 0, 0, 0.87)'
               : 'rgb(255, 255, 255, 100%)'
         }`,
      },
   },
   [`${classes.inputMouseEvents}`]: {
      border: `1px solid ${
         theme.palette.mode === 'light'
            ? 'rgba(0, 0, 0, 0.87)'
            : 'rgb(255, 255, 255, 100%)'
      }`,
   },
   [`${classes.input}`]: {
      marginLeft: theme.spacing(1),
      flex: 1,
   },
   [`${classes.iconButton}`]: {
      padding: 10,
   },
}));

const TableSearchBar = (props) => {
   const { style, placeholder } = props;

   return (
      <Root component="form" className={classes.root} style={style}>
         <InputBase
            {...props}
            className={classes.input}
            onFocus={(e) =>
               e.target.closest('form').classList.add(classes.inputMouseEvents)
            }
            onBlur={(e) =>
               e.target.closest('form').classList.remove(classes.inputMouseEvents)
            }
            placeholder={placeholder}
            inputProps={{ 'aria-label': 'standard search', sx: { pl: 1 } }}
            fullWidth
            endAdornment={
               <IconButton
                  type="submit"
                  onClick={(e) => e.preventDefault()}
                  aria-label="search"
               >
                  <SearchIcon />
               </IconButton>
            }
         />
      </Root>
   );
};

TableSearchBar.defaultProps = {
   placeholder: 'Search here...',
   style: {},
};

TableSearchBar.propTypes = {
   style: PropTypes.object,
   placeholder: PropTypes.string,
};

export default TableSearchBar;
