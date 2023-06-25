import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import Backup from '@mui/icons-material/Backup';
import Restore from '@mui/icons-material/Restore';
import Delete from '@mui/icons-material/Delete';
import Add from '@mui/icons-material/Add';
import {Divider, IconButton, Grid, Typography, Container} from '@mui/material';
import {formartAMPM, randomDate} from '../common/Methods';
import LinearBuffer from '../common/LinearBuffer';
import StyledTooltip from '../common/StyledTooltip';
import BackupModal from '../components/backup/BackupModal';
import {useDisplay} from '../context/DisplayProvider';
import {usePreferences, useStableSort} from "@renderer/context/UtilityProvider";

interface RowProps {
    row: {
        id: number;
        date: string;
        filename: string;
        location: string;
        filesize?: number;
    };
}

function createData(
    id: number,
    date: string,
    filename: string,
    location: string,
    filesize?: number
): RowProps['row'] {
    return {id, date, filename, location, filesize};
}

const Row = ({row}: RowProps) => {
    const {filesize, filename, location, id, date} = row;
    const [showBar, setShowBar] = React.useState(false);
    const {handleModal} = useDisplay();

    const ProgressBar = React.memo(() => {
        if (filesize === null) {
            return <LinearBuffer/>;
        }
        if (showBar) {
            return <LinearBuffer/>;
        }
        return (
            <>
                <StyledTooltip placement="top" title="Restore">
                    <IconButton onClick={() => setShowBar(true)}>
                        <Restore/>
                    </IconButton>
                </StyledTooltip>
                {location === 'remote' ? (
                    <StyledTooltip placement="top" title="Backup">
                        <IconButton>
                            <Backup/>
                        </IconButton>
                    </StyledTooltip>
                ) : null}
                <StyledTooltip placement="top" title="Delete Backup">
                    <IconButton
                        onClick={() =>
                            handleModal({
                                show: 'dialog.password',
                            })
                        }
                    >
                        <Delete/>
                    </IconButton>
                </StyledTooltip>
            </>
        );
    });

    return (
        <TableRow hover>
            <TableCell align="center">{id}</TableCell>
            <TableCell align="left">{date}</TableCell>
            <TableCell align="left" className="text-sentence-case">
                {filename}
            </TableCell>
            <TableCell align="right">{`${filesize} MB`}</TableCell>
            <TableCell align="left">
                <Typography noWrap>{location}</Typography>
            </TableCell>
            <TableCell align="right" sx={{whiteSpace: 'nowrap'}} padding="checkbox">
                <ProgressBar/>
            </TableCell>
        </TableRow>
    );
};

const BackupRestore = () => {
    const [open, setOpen] = React.useState(false);
    const {dense} = usePreferences();
    const {stableSort} = useStableSort();

    const [rows, setRows] = React.useState([
        createData(
            1,
            `${randomDate()}  ${formartAMPM(new Date())}`,
            `backup-${randomDate()}.sql `,
            'remote',
            37
        ),
        createData(
            2,
            `${randomDate()}  ${formartAMPM(new Date())}`,
            `backup-${randomDate()}.sql `,
            'local',
            24
        ),
        createData(
            3,
            `${randomDate()}  ${formartAMPM(new Date())}`,
            `backup-${randomDate()}.sql `,
            'remote',
            67
        ),
        createData(
            4,
            `${randomDate()}  ${formartAMPM(new Date())}`,
            `backup-${randomDate()}.sql `,
            'local',
            3.9
        ),
        createData(
            5,
            `${randomDate()}  ${formartAMPM(new Date())}`,
            `backup-${randomDate()}.sql `,
            'remote',
            24
        ),
    ]);

    const handleBackup = (data: { filename: string; dirname: string }) =>
        setRows((prev) => [
            ...prev,
            createData(
                rows.length + 1,
                `${randomDate()}  ${formartAMPM(new Date())}`,
                data.filename,
                data.dirname
            ),
        ]);

    return (
        <Container>
            <Grid
                container
                justifyContent="space-between"
                alignItems="center"
                sx={{marginBottom: 3}}
            >
                <Grid item xs={7}>
                    <Typography variant="h6" component="div">
                        System Backup &amp; Restore
                    </Typography>
                </Grid>
                <Grid item container xs={5} justifyContent="flex-end">
                    <div>
                        <Button
                            startIcon={<Add/>}
                            onClick={() => setOpen(true)}
                            variant="contained"
                            color="primary"
                        >
                            New Backup
                        </Button>
                    </div>
                </Grid>
            </Grid>

            <Divider sx={{margin: (theme) => theme.spacing(2, 0)}}/>

            <Table
                sx={{minWidth: 650}}
                size={dense ? 'small' : 'medium'}
                aria-label="system backup and restore"
            >
                <TableHead>
                    <TableRow>
                        <TableCell align="center">ID</TableCell>
                        <TableCell align="left">Date</TableCell>
                        <TableCell align="left">File Name</TableCell>
                        <TableCell align="right">File Size</TableCell>
                        <TableCell align="left">Location</TableCell>
                        <TableCell align="center">Action</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {stableSort(rows, 'desc', 'id').map((row) => (
                        <Row row={row} key={row.filename}/>
                    ))}
                </TableBody>
            </Table>
            <BackupModal handleBackup={handleBackup} open={open} setOpen={setOpen}/>
        </Container>
    );
};

export default BackupRestore;
