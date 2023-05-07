import * as React from 'react';
import { InputBase, TableCell, TableRow } from '@mui/material';

interface Props {
  id: number;
}

const BatchInvRow = (props: Props) => {
  const { id } = props;
  const [disableCells] = React.useState(false);

  return (
    <TableRow
      sx={{
        ...(disableCells
          ? {
              backgroundColor: (theme) => theme.palette.action.disabled,
              color: (theme) => theme.palette.text.disabled,
            }
          : {}),
      }}
    >
      <TableCell align="center" sx={{ position: 'sticky', right: 0 }}>
        {id}
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          type="number"
          data-purpose="table-row"
          data-description="petty-cash-voucher"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          type="number"
          data-purpose="table-row"
          data-description="petty-cash-voucher"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-description"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-deposite"
          type="text"
        />
      </TableCell>
      <TableCell
        padding="none"
        sx={{ border: (theme) => `1px solid ${theme.palette.divider}` }}
      >
        <InputBase
          sx={{ px: 2 }}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-balance"
          type="text"
        />
      </TableCell>
      <TableCell colSpan={2} />
    </TableRow>
  );
};

export default BatchInvRow;
