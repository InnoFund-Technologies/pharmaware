import { Box, styled, TableCell, TableRow } from '@mui/material';

const Container = styled(Box)(({ theme }) => ({
  position: 'absolute',
  display: 'none',
  alignItems: 'center',
  backgroundColor: '#303030',
  opacity: 1,
  justifyContent: 'space-around',
  paddingRight: 8,
  paddingLeft: 8,
  minWidth: 100,
  height: 'calc(100% - 2px)',
  top: '50%',
  transform: 'translateY(-50%)',
  right: 0,
  whiteSpace: 'nowrap',
  zIndex: theme.zIndex.tooltip,
}));

interface TableCellActionsProps {
  children: JSX.Element[] | JSX.Element;
}

export const TableCellActions = ({ children }: TableCellActionsProps) => (
  <TableCell padding="none" sx={{ maxWidth: 0 }}>
    <Container className="tr-actions">{children}</Container>
  </TableCell>
);

const TableRowActions = styled(TableRow)(() => ({
  position: 'relative',
  '&:hover': {
    '& .tr-actions': {
      display: 'flex',
    },
  },
}));

export default TableRowActions;
