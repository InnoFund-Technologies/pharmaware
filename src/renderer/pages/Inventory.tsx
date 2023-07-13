import React from 'react';
import {Box, IconButton, TextField,} from '@mui/material';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import SearchIcon from '@mui/icons-material/Search';
import {useAppSelector} from "@renderer/util/reduxHooks";
import DataTable from "@renderer/components/drugstable/DataTable";
import {GridColDef} from "@mui/x-data-grid";
import {IDrug} from "@renderer/interface";

const gridColDef: GridColDef<IDrug>[] = [
    {field: 'code', headerName: 'Code', width: 80},
    {
        field: 'tradeName',
        headerName: 'Trade name',
        flex: 1,
        minWidth: 200,
    },
    {
        field: 'genericName',
        headerName: 'Generic name',
        width: 200,
    },
    {
        field: 'forms',
        headerName: 'Forms',
        width: 150,
    },
    {
        field: 'form',
        headerName: 'Form',
        type: 'number',
    },
    {
        field: 'strength',
        headerName: 'Strength',
        type: 'number',
        width: 80,
    },
    {
        field: 'quantity',
        headerName: 'Quantity',
        type: 'number',
        width: 150,
        editable: true,
    },
    {
        field: 'supplyQuantity',
        headerName: 'Supply quantity',
        type: 'number',
        width: 150,
    },
    {
        field: 'costPrice',
        headerName: 'Cost price',
        type: 'number',

    },
    {
        field: 'sellPrice',
        headerName: 'Sell price',
        type: 'number',
        editable: true,
    },
    {
        field: 'orderDate',
        headerName: 'Order date',
    },
    {
        field: 'expiryDate',
        headerName: 'Exp date',
    },
    {
        field: 'category',
        headerName: 'Category',
        type: 'number',
    },
    {
        field: 'dosageType',
        headerName: 'Dosage type',
    },
    {
        field: 'dosageInitials',
        headerName: 'Dosage',
        width: 150,
        editable: true,
    },
    {
        field: 'regNum',
        headerName: 'Registration #',
        width: 150,
    },
    {
        field: 'negDispense',
        headerName: 'Neg dispense',
        width: 150,
    },
    {
        field: 'batchNumber',
        headerName: 'Batch num',
    },

    {
        field: 'supplier',
        headerName: 'Supplier',
        width: 150,
    },
    {
        field: 'suppAddress',
        headerName: 'Supplier address',
        width: 150,
    },
    {
        field: 'suppTelephone',
        headerName: 'Supplier telephone',
        width: 150,
    },
    {
        field: 'manufacturer',
        headerName: 'Manufacturer',
        width: 150,
    },
];


const Inventory = () => {
    const inventory = useAppSelector((state) => state.drugs);
    const [showFilters, setShowFilters] = React.useState(true);

    return (
        <Box
            sx={{
                position: 'fixed',
                transform: 'translateZ(0px)',
                flexGrow: 1,
                right: 0,
                left: 0,
                bottom: 8,
                top: showFilters ? 85 : 20,
                transition: (theme) =>
                    theme.transitions.create('top', {
                        easing: theme.transitions.easing.sharp,
                        duration:
                            theme.transitions.duration[
                                showFilters ? 'enteringScreen' : 'leavingScreen'
                                ],
                    }),
            }}
        >
            <Box
                sx={{
                    p: 0.5,
                    pb: 0,
                    justifyContent: 'space-between',
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    bgcolor: 'background.paper',
                }}
            >
                <Box sx={{p: 1, display: 'flex', alignItems: 'center'}}>
                    <IconButton sx={{ml: 3}} onClick={() => setShowFilters(false)}>
                        <FilterAltOffIcon/>
                    </IconButton>
                </Box>
                <TextField
                    variant="outlined"
                    size="small"
                    placeholder="Search…"
                    InputProps={{
                        startAdornment: <SearchIcon fontSize="small" sx={{mr: 1.5}}/>,
                    }}
                    type={'search'}
                />
            </Box>
            <DataTable data={inventory} columns={gridColDef}/>

        </Box>
    );
};

export default Inventory;
