import * as React from 'react';
import MenuItem from '@mui/material/MenuItem';
import {
  Box,
  ButtonGroup,
  IconButton,
  inputBaseClasses,
  Menu,
  Paper,
  TextField,
} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import { Note } from '@mui/icons-material';
import constants from '../redux/constants';
import StyledTooltip from './StyledTooltip';

interface Props {
  handlePrint: () => void;
  handleTenderChange: (tender: string) => void;
  disablePrint: boolean;
}

const TenderSelect = (props: Props) => {
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
  const [activetender, setActiveTender] = React.useState('All');
  const { handlePrint, handleTenderChange, disablePrint } = props;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (tender: string) => {
    setActiveTender(tender);
    handleTenderChange(tender);
    setAnchorEl(null);
  };

  return (
    <Paper square elevation={2}>
      <Box
        sx={{
          padding: (theme) => theme.spacing(1, 2),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <span>Tender</span>:{' '}
          <TextField
            spellCheck="false"
            aria-haspopup="true"
            size="small"
            sx={{
              width: 140,
              ml: 1,
              [`.${inputBaseClasses.input}`]: {
                textTransform: 'capitalize',
              },
            }}
            value={activetender}
            onClick={handleClick}
          />
        </Box>
        <ButtonGroup>
          <StyledTooltip title="Print">
            <span>
              <IconButton
                disabled={disablePrint}
                color="primary"
                onClick={handlePrint}
              >
                <PrintIcon />
              </IconButton>
            </span>
          </StyledTooltip>
          <StyledTooltip title="Note">
            <span>
              <IconButton
                disabled={disablePrint}
                color="primary"
                onClick={handlePrint}
              >
                <Note />
              </IconButton>
            </span>
          </StyledTooltip>
        </ButtonGroup>
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        elevation={3}
        autoFocus
        id="menu-list-grow"
      >
        {constants.tenderOptions.map((tender) => (
          <MenuItem
            key={tender}
            onClick={() => handleClose(tender)}
            sx={{ textTransform: 'uppercase', fontSize: 14 }}
          >
            {tender}
          </MenuItem>
        ))}
      </Menu>
    </Paper>
  );
};

export default TenderSelect;
