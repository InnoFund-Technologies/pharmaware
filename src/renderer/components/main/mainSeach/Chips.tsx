import React from 'react';
import PropTypes from 'prop-types';
import { Chip, Stack, styled, Typography } from '@mui/material';
import {SearchBy} from "@renderer/interface";

const StyledChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'searchBy',
})<{
  onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  searchBy: boolean;
}>(({ theme, searchBy }) => ({
  borderRadius: 50,
  fontSize: 12,
  whiteSpace: 'nowrap',
  border: `1px solid ${searchBy ? '#0056b3' : theme.palette.divider}`,
  padding: theme.spacing(0.5, 1),
  backgroundColor: searchBy ? '#0056b3' : 'transparent',
  ...(searchBy && { color: '#fff' }),
  '&:hover': {
    backgroundColor: '#0056b3',
    borderColor: 'transparent',
    color: '#fff',
  },
}));

interface ChipsProps {
  handleChipClick: (
    by: SearchBy,
    event:
      | React.MouseEvent<HTMLDivElement, MouseEvent>
      | React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
  searchBy: SearchBy;
}

const Chips = ({ searchBy, handleChipClick }: ChipsProps) => (
  <Stack direction="row" mb={2} spacing={1} alignItems="center">
    <Typography
      variant="body2"
      sx={{ whiteSpace: 'nowrap', display: { xs: 'none', lg: 'block' } }}
    >
      Search:
    </Typography>

    <StyledChip
      clickable
      sx={{ mx: 2 }}
      onClick={(event) => handleChipClick('all', event)}
      searchBy={searchBy.includes('all')}
      label="All"
    />
    <StyledChip
      clickable
      sx={{ mx: 2 }}
      onClick={(event) => handleChipClick('drug', event)}
      searchBy={searchBy.includes('drug')}
      label="Drugs"
    />
    <StyledChip
      clickable
      sx={{ mr: 2 }}
      onClick={(event) => handleChipClick('page', event)}
      searchBy={searchBy.includes('page')}
      label="Pages"
    />
    <StyledChip
      clickable
      onClick={(event) => handleChipClick('patient', event)}
      searchBy={searchBy.includes('patient')}
      label="Patients"
    />
  </Stack>
);

Chips.propTypes = {
  searchBy: PropTypes.string.isRequired,
  handleChipClick: PropTypes.func.isRequired,
};

export default Chips;
