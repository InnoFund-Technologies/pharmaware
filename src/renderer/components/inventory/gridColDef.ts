import { GridColDef } from '@mui/x-data-grid';
import clsx from 'clsx';
import { formatAsMoney } from '../../common/Methods';
import renderCellExpandnd from './renderCellExpand';

const gridColDef: GridColDef[] = [
  { field: 'code', headerName: 'Code', width: 80 },
  {
    field: 'tradeName',
    headerName: 'Trade name',
    flex: 1,
    minWidth: 200,
    cellClassName: 'drug-tradeName',
    renderCell: renderCellExpandnd,
  },
  {
    field: 'genericName',
    headerName: 'Generic name',
    width: 200,
    cellClassName: 'drug-genericName',
    renderCell: renderCellExpandnd,
  },
  {
    field: 'forms',
    headerName: 'Forms',
    width: 150,
    cellClassName: 'drug-forms',
  },
  {
    field: 'form',
    headerName: 'Form',
    type: 'number',
    // width: 150,
    cellClassName: 'drug-form',
  },
  {
    field: 'str',
    headerName: 'Strength',
    type: 'number',
    width: 80,
    cellClassName: (params) =>
      clsx('drug-str', {
        negative: params.value < 0,
        positive: params.value > 0,
      }),
  },
  {
    field: 'qty',
    headerName: 'Quantity',
    type: 'number',
    width: 150,
    cellClassName: 'drug-qty',
    editable: true,
  },
  {
    field: 'suppQty',
    headerName: 'Supply qty',
    type: 'number',
    width: 150,
    cellClassName: 'drug-suppQty',
  },
  {
    field: 'costPrice',
    headerName: 'Cost price',
    type: 'number',
    // width: 150,
    cellClassName: 'drug-costPrice',
    valueFormatter: ({ value }) => formatAsMoney(value),
  },
  {
    field: 'sellPrice',
    headerName: 'Sell price',
    type: 'number',
    // width: 150,
    editable: true,
    valueFormatter: ({ value }) => formatAsMoney(value),
  },
  {
    field: 'orderDt',
    headerName: 'Order date',
    // width: 150,
    cellClassName: 'drug-orderDt',
  },
  {
    field: 'expDt',
    headerName: 'Exp date',
    // width: 150,
    cellClassName: 'drug-expDt',
  },
  {
    field: 'cat',
    headerName: 'Category',
    type: 'number',
    // width: 150,
    cellClassName: 'drug-category',
  },
  {
    field: 'dsgType',
    headerName: 'Dsg type',
    // width: 150,
    cellClassName: 'drug-dsgType',
  },
  {
    field: 'dsgInitials',
    headerName: 'Std dsg',
    width: 150,
    cellClassName: 'drug-dsgInitials',
    renderCell: renderCellExpandnd,
    editable: true,
  },
  {
    field: 'regNum',
    headerName: 'Reg num',
    width: 150,
    cellClassName: 'drug-regNum',
  },
  {
    field: 'negDispense',
    headerName: 'Neg dispense',
    width: 150,
    cellClassName: 'drug-negDispense',
    // valueParser: (value) => console.log(value),
  },
  {
    field: 'batNum',
    headerName: 'Batch num',
    // width: 150,
    cellClassName: 'drug-batNum',
  },

  {
    field: 'supplier',
    headerName: 'Supplier',
    width: 150,
    cellClassName: 'drug-supplier',
    renderCell: renderCellExpandnd,
  },
  {
    field: 'suppAddr',
    headerName: 'Supplier addr',
    width: 150,
    cellClassName: 'drug-suppAddr',
    renderCell: renderCellExpandnd,
  },
  {
    field: 'suppTel',
    headerName: 'Supplier tel',
    width: 150,
    cellClassName: 'drug-suppTel',
  },
  {
    field: 'mfr',
    headerName: 'Manufacturer',
    width: 150,
    cellClassName: 'drug-mfr',
    renderCell: renderCellExpandnd,
  },
];

export default gridColDef;
