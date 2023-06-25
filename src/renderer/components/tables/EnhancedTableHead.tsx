import React from "react";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableSortLabel from "@mui/material/TableSortLabel";
import Box from "@mui/material/Box";
import {visuallyHidden} from "@mui/utils";
import {IPatient} from "../../interface";

type Order = 'asc' | 'desc';

export default function EnhancedTableHead(
    props: {
        onRequestSort: (
            event: React.MouseEvent<unknown>,
            property: keyof IPatient
        ) => void;
        order: Order;
        orderBy: string;
        headCells: {
            id: keyof IPatient;
            label: string;
            numeric: boolean;
            align?: 'left' | 'right';
            hasSort: boolean;
        }[]
    }) {
    const {order, orderBy, onRequestSort, headCells} = props;

    const createSortHandler =
        (property: keyof IPatient) => (event: React.MouseEvent<unknown>) => {
            onRequestSort(event, property);
        };

    return (
        <TableHead>
            <TableRow>
                {headCells.map((headCell) => (
                    <TableCell
                        key={headCell.id}
                        align={headCell.numeric ? 'right' : 'left'}
                        sortDirection={orderBy === headCell.id ? order : false}
                    >
                        <TableSortLabel
                            active={orderBy === headCell.id}
                            direction={orderBy === headCell.id ? order : 'asc'}
                            onClick={createSortHandler(headCell.id)}
                        ><>
                            {headCell.label}
                            {orderBy === headCell.id ? (
                                <Box component="span" sx={visuallyHidden}>
                                    {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                                </Box>
                            ) : null}
                        </>
                        </TableSortLabel>
                    </TableCell>
                ))}
                <TableCell>Address</TableCell>
            </TableRow>
        </TableHead>
    );
}
