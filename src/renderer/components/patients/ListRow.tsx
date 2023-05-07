import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import EditIcon from '@mui/icons-material/Edit';
import { styled } from '@mui/material';
import { formatAsMoney } from '../../common/Methods';
import TableRowActions, {
  TableCellActions,
} from '../../common/TableRowActions';
import { useDisplay } from '../../context/DisplayProvider';
import {IDrug} from "../../redux/drugsReducer";

interface ListRowProps {
  drug: Drug;
  handleClick: (drug: Drug) => void;
  handleDBClick: (drug: Drug) => void;
  isItemSelected: boolean;
  labelId: string;
  columns: string | string[];
}
const StyledTableCell = styled(TableCell)(() => ({
  whiteSpace: 'nowrap',
}));

const ListRow = (props: ListRowProps) => {
  const { handleModal } = useDisplay();
  const { isItemSelected, handleClick, drug, handleDBClick, columns, labelId } =
    props;

  return (
    <TableRowActions
      hover
      role="checkbox"
      id={labelId}
      onClick={() => handleClick(drug)}
      onDoubleClick={() => handleDBClick(drug)}
      sx={{
        bgcolor: drug.negDispense ? 'action.disabledBackground' : 'transparent',
      }}
      tabIndex={-1}
      selected={isItemSelected}
    >
      <StyledTableCell padding="checkbox">
        <Checkbox checked={isItemSelected} disabled={drug.negDispense} />
      </StyledTableCell>
      <StyledTableCell>{drug.orderDt}</StyledTableCell>
      <StyledTableCell
        sx={{ textTransform: 'capitalize' }}
        title={drug.tradeName}
      >
        {`${drug.str} ${drug.tradeName}`}
      </StyledTableCell>
      <StyledTableCell align="right">{drug.form}</StyledTableCell>
      <StyledTableCell>{drug.dsgInitials}</StyledTableCell>
      <StyledTableCell align="center">{drug.qty}</StyledTableCell>
      <StyledTableCell sx={{}} align="right">
        {formatAsMoney(drug.sellPrice)}
      </StyledTableCell>
      <TableCellActions>
        <IconButton size="small">
          <InfoOutlinedIcon />
        </IconButton>
        <IconButton size="small">
          <EditIcon />
        </IconButton>
        <IconButton onClick={() => handleModal({ show: 'pass' })} size="small">
          <DeleteIcon />
        </IconButton>
      </TableCellActions>
    </TableRowActions>
  );
};

export default ListRow;
