import { styled, TextareaAutosize } from '@mui/material';

export default styled(TextareaAutosize)(({ theme }) => ({
  backgroundColor: 'transparent',
  outline: 'none',
  borderRadius: theme.shape.borderRadius,
  color: 'inherit',
  font: 'inherit',
  padding: theme.spacing(2),
  width: '100%',
}));
