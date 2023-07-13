import * as React from 'react';
import {DataGrid, GridColDef, GridRowParams} from '@mui/x-data-grid';
import {ISale, SearchData} from "@renderer/interface";
import {CSSObject} from "@mui/material/styles";

type DataType = Partial<SearchData | ISale>;

interface DrugsTableProps {
    data: DataType[];
    columns: GridColDef<DataType>[],
    onDbClick?: (params: GridRowParams<DataType>) => void;
    pageSize?: number;
    sx?: CSSObject;
    isRowSelectable?: boolean
}

export default function DataTable(
    {
        data = [], columns, onDbClick, pageSize, sx,
        isRowSelectable = true
    }: DrugsTableProps) {
    return (
        <div style={{height: '100%', width: '100%'}}>
            <DataGrid
                rows={data}
                columns={columns}
                sx={sx}
                initialState={{
                    pagination: {
                        paginationModel: {page: 0, pageSize: pageSize | 10},
                    },
                }}
                isRowSelectable={(d) => {
                    console.log(d.row.code)
                    return true
                }}
                onRowDoubleClick={onDbClick}
                pageSizeOptions={[5, 10]}
                checkboxSelection
            />
        </div>
    );
}
