import PropTypes from 'prop-types';
import {
    Container,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import {DeleteOutlined, EditOutlined} from '@mui/icons-material';
import Header from '../components/header/Header';
import {TableCellActions} from '../common/TableRowActions';
import {useAppSelector} from '../util/reduxHooks';

interface RowProps {
    physician: {
        id: number;
        name: {
            initials: string;
            surname: string;
        };
        degree: {
            name: string;
            uni: string;
        };
        email: string;
        tel: string;
        address: { house: string; city: string };
        title: string;
        mobile: string;
    };
}

const Row = ({physician}: RowProps) => {
    const {id, title, name, degree, email, tel, mobile, address} = physician;
    return (
        <TableRow
            sx={{
                cursor: 'pointer',
                position: 'relative',
                '&:hover': {
                    '& .tr-actions': {
                        display: 'flex',
                    },
                },
            }}
            hover
        >
            <TableCell sx={{height: 47}}>{id}</TableCell>
            <TableCell>{`${title} ${name.initials} ${name.surname}`}</TableCell>
            <TableCell
                sx={{textTransform: 'uppercase'}}
            >{`${degree.name} (${degree.uni})`}</TableCell>
            <TableCell sx={{textTransform: 'initial'}}>{email}</TableCell>
            <TableCell>{tel}</TableCell>
            <TableCell>{mobile}</TableCell>
            <TableCell>
                {`${address.house} ${address.city}`}
                <TableCellActions>
                    <IconButton size="small">
                        <EditOutlined/>
                    </IconButton>
                    <IconButton size="small">
                        <DeleteOutlined/>
                    </IconButton>
                </TableCellActions>
            </TableCell>
            <TableCell/>
        </TableRow>
    );
};

Row.propTypes = {
    physician: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        name: PropTypes.shape({
            initials: PropTypes.string,
            surname: PropTypes.string,
        }).isRequired,
        degree: PropTypes.shape({
            name: PropTypes.string,
            uni: PropTypes.string,
        }),
        address: PropTypes.shape({
            house: PropTypes.string,
            city: PropTypes.string,
        }),
        email: PropTypes.string,
        tel: PropTypes.string,
        mobile: PropTypes.string,
    }).isRequired,
};

const Physician = () => {
    const physicians = useAppSelector((state) => state.physicians);

    return (
        <Container>
            <Header header="Physicians" divider/>

            <Paper>
                <TableContainer sx={{maxHeight: 499}}>
                    <Table stickyHeader size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Degree</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Tel</TableCell>
                                <TableCell>Mobile</TableCell>
                                <TableCell>Address</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {physicians.map((physician) => (
                                <Row key={physician.id} physician={physician}/>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Container>
    );
};

Physician.propTypes = {};

export default Physician;
