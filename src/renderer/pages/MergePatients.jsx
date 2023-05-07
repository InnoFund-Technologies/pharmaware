import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button,
  Grid,
  Radio,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import { CompareArrows } from '@mui/icons-material';
import Section from '../containers/Section';
import { isObjEmpty } from '../common/Methods';
import PatientSearch from '../components/patients/PatientSearch';
import { useDisplay } from '../context/DisplayProvider';

const template = {
  prefix: 'prefix',
  name: 'full name',
  dob: 'date of birth',
  weight: 'weight',
  height: 'height',
  gender: 'gender',
  medAidNum: 'medical aid',
  address: 'address',
  mobile: 'mobile',
};
export const MergePatients = () => {
  const tempKeys = Object.keys(template);
  const [rowChecked, setRowChecked] = React.useState({});
  const [merged, setMerged] = React.useState({});
  const columnNames = ['source', 'destination'];
  const { handleModal } = useDisplay();
  const [files, setFiles] = React.useState({
    destination: {},
    source: {},
  });

  // ? update merged with selected options
  const handleSelect = () => {
    let newMerge;
    if (!isObjEmpty(files.destination) && !isObjEmpty(files.source)) {
      Object.keys(rowChecked).map((rowName) => {
        if (rowChecked[rowName] === 'source') {
          newMerge = { ...newMerge, [rowName]: files.source[rowName] };
        } else {
          newMerge = { ...newMerge, [rowName]: files.destination[rowName] };
        }
        return 0;
      });
      return setMerged(newMerge);
    }
    return 0;
  };

  // ? dafault checked 'destination'
  React.useEffect(() => {
    const selected = Object.keys(template).reduce(
      (acc, val) => ({ ...acc, [val]: 'destination' }),
      {}
    );
    return setRowChecked(selected);
  }, [setRowChecked]);

  // ? update merge of radio check change
  React.useEffect(handleSelect, [rowChecked, files]);

  // ? update files on search selection
  const handleSearch = (data, fileType) =>
    setFiles({ ...files, [fileType]: data || {} });

  const handleMerge = () => {
    handleModal({
      show: 'noty.snackbar',
      data: { message: `Merged!` },
    });
    setTimeout(() => {
      setFiles({ destination: {}, source: {} });
      setMerged({});
    }, 500);
  };

  const handleChange = (file, rowItem) =>
    setRowChecked({ ...rowChecked, [rowItem]: file });

  const MergeColumn = React.memo((props) => {
    const { columnName, rowName } = props;

    return (
      <TableRow hover>
        <TableCell
          padding="none"
          onClick={() => handleChange(columnName, rowName)}
        >
          <Box
            sx={{
              height: 50,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Radio
              disabled={isObjEmpty(files[columnName])}
              value="source"
              checked={rowChecked[rowName] === columnName}
            />
            {rowName === 'address' ? (
              <Typography sx={{ textTransform: 'inherit' }}>
                {`${
                  files[columnName].address?.house
                    ? files[columnName].address.house
                    : ''
                } ${
                  files[columnName].address?.city
                    ? files[columnName].address.city
                    : ''
                }`}
              </Typography>
            ) : (
              <Typography sx={{ textTransform: 'inherit' }}>
                {files[columnName][rowName]}
              </Typography>
            )}
          </Box>
        </TableCell>
      </TableRow>
    );
  });

  MergeColumn.propTypes = {
    rowName: PropTypes.oneOf(tempKeys).isRequired,
    columnName: PropTypes.oneOf(['destination', 'source']).isRequired,
  };

  return (
    <Section>
      <Grid container sx={{ bgcolor: 'background.paper', pb: 2 }}>
        <Grid item container alignItems="center" pr={3} xs={2}>
          <Typography variant="h6">Merge Patient Files</Typography>
        </Grid>
        {columnNames.map((colname) => (
          <Grid
            item
            alignItems="center"
            xs={4}
            key={colname}
            sx={{ py: 2, pl: 2, pr: 1 }}
          >
            <PatientSearch
              noAddNew
              placeholder={`Search ${colname}`}
              datalistProps={{
                getOptionDisabled: (patient) =>
                  Object.is(
                    JSON.stringify(patient).trim().toLowerCase(),
                    JSON.stringify(
                      files[colname === 'source' ? 'destination' : 'source']
                    )
                      .trim()
                      .toLowerCase()
                  ),
              }}
              handleSelected={(search) => handleSearch(search, colname)}
            />
          </Grid>
        ))}
        <Grid
          item
          alignItems="center"
          justifyContent="center"
          display="flex"
          xs={2}
        >
          <Button
            startIcon={<CompareArrows />}
            size="large"
            onClick={handleMerge}
            variant="contained"
            color="primary"
          >
            Merge
          </Button>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={2}>
          <Table>
            <TableBody>
              {tempKeys.map((rowItem) => (
                <TableRow key={rowItem}>
                  <TableCell padding="none">
                    <Box
                      sx={{
                        height: 50,
                        pl: 1,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <Typography sx={{ textTransform: 'capitalize' }}>
                        {template[rowItem]}
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Grid>

        {columnNames.map((columnName) => (
          <Grid item xs={4} key={columnName}>
            <Table>
              <TableBody>
                {tempKeys.map((rowName) => (
                  <MergeColumn
                    key={rowName}
                    columnName={columnName}
                    rowName={rowName}
                  />
                ))}
              </TableBody>
            </Table>
          </Grid>
        ))}

        <Grid item xs={2}>
          <Table>
            <TableBody>
              {tempKeys.map((rowName) => (
                <TableRow key={rowName} hover>
                  <TableCell padding="none">
                    <Box
                      sx={{
                        height: 50,
                        pl: 1,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {rowName === 'address' ? (
                        <Typography sx={{ textTransform: 'inherit' }}>
                          {`${
                            merged[rowName]?.house ? merged[rowName].house : ''
                          } ${
                            merged[rowName]?.city ? merged[rowName].city : ''
                          }`}
                        </Typography>
                      ) : (
                        <Typography sx={{ textTransform: 'inherit' }}>
                          {merged[rowName]}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Grid>
      </Grid>
    </Section>
  );
};

export default MergePatients;
