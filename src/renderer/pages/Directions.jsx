import React from 'react';
import PropTypes from 'prop-types';
import {
  alpha,
  Button,
  ButtonGroup,
  Grid,
  IconButton,
  iconButtonClasses,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { Add, DeleteOutlined, PublishedWithChanges } from '@mui/icons-material';
import Section from '../containers/Section';
import Header from '../components/header/Header';
import { useAction } from '../util/hooks';

const Row = ({ statement, direction, handleClick, stateDir, deleteDir }) => (
  <TableRow
    sx={{
      cursor: 'pointer',
      ...(direction === stateDir && {
        bgcolor: (theme) =>
          alpha(
            theme.palette.primary.main,
            theme.palette.action.activatedOpacity
          ),
      }),
      '&:hover': {
        [`& .${iconButtonClasses.root}`]: {
          display: 'inline-flex',
        },
      },
    }}
    hover
  >
    <TableCell
      sx={{ textTransform: 'initial' }}
      onClick={() =>
        handleClick({
          direction,
          statement,
        })
      }
    >
      {direction}
    </TableCell>
    <TableCell
      onClick={() =>
        handleClick({
          direction,
          statement,
        })
      }
    >
      {statement}
    </TableCell>
    <TableCell align="right" sx={{ height: 47 }}>
      <IconButton size="small" sx={{ display: 'none' }} onClick={deleteDir}>
        <DeleteOutlined />
      </IconButton>
    </TableCell>
  </TableRow>
);

Row.propTypes = {
  handleClick: PropTypes.func.isRequired,
  deleteDir: PropTypes.func.isRequired,
  statement: PropTypes.string.isRequired,
  direction: PropTypes.string.isRequired,
  stateDir: PropTypes.string.isRequired,
};

const Directions = () => {
  const { directions } = useSelector((state) => state.drug);
  const dirKeys = Object.keys(directions);
  const { addDirection, changeDirection, removeDirection } = useAction();
  const [{ direction, statement }, setNewDirections] = React.useState({
    direction: '',
    statement: '',
  });

  const [{ dirExists, dirEmpty }, setDirRules] = React.useState({
    dirExists: false,
    dirEmpty: false,
  });

  const [{ statExists, statEmpty }, setStatRules] = React.useState({
    statExists: false,
    statEmpty: false,
  });

  const disabled = directions[direction];

  const handleChange = (event) => {
    if (event.target.name === 'direction') {
      setDirRules((prev) => ({ ...prev, dirEmpty: false }));
    } else {
      setStatRules((prev) => ({ ...prev, statExists: false }));
    }

    if (event.target.name === 'statement') {
      setStatRules((prev) => ({ ...prev, statEmpty: false }));
    } else {
      setDirRules((prev) => ({ ...prev, dirExists: false }));
    }

    setNewDirections((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleClick = (param) => {
    setNewDirections(param);
  };

  const validate = () => {
    let subStat = false;
    let subDir = false;

    if (direction === '') {
      setDirRules((prev) => ({ ...prev, dirEmpty: true }));
    } else if (directions[direction]) {
      setDirRules((prev) => ({ ...prev, dirExists: true }));
    } else {
      subDir = true;
    }

    if (statement === '') {
      setStatRules((prev) => ({ ...prev, statEmpty: true }));
    } else if (Object.values(directions).includes(statement)) {
      setStatRules((prev) => ({ ...prev, statExists: true }));
    } else {
      subStat = true;
    }

    return subDir && subStat;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    return validate() && addDirection({ [direction]: statement });
  };

  const handleDirChange = () => changeDirection({ direction, statement });

  return (
    <Section>
      <Header header="Directions" divider />
      <Grid container spacing={2}>
        <Grid item xs={5}>
          <Paper>
            <TableContainer sx={{ maxHeight: 499 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Direction</TableCell>
                    <TableCell>Statement</TableCell>
                    <TableCell sx={{ width: 80 }} />
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dirKeys.sort().map((dir) => (
                    <Row
                      key={dir}
                      direction={dir}
                      stateDir={direction}
                      handleClick={handleClick}
                      deleteDir={() => removeDirection(dir)}
                      statement={directions[dir]}
                    />
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
        <Grid item xs={7}>
          <Paper sx={{ p: 2 }} component="form">
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="h6">Add custom direction</Typography>
              <ButtonGroup variant="outlined">
                <Button
                  startIcon={<Add />}
                  disabled={!!disabled}
                  name="add"
                  onClick={handleSubmit}
                >
                  Add
                </Button>
                <Button
                  startIcon={<PublishedWithChanges />}
                  name="change"
                  onClick={handleDirChange}
                >
                  Change direction
                </Button>
              </ButtonGroup>
            </Stack>
            <Stack
              direction="row"
              spacing={2}
              sx={{ pb: 2, pt: 3, position: 'relative' }}
            >
              <TextField
                size="small"
                name="direction"
                value={direction}
                error={dirEmpty || dirExists}
                required
                fullWidth
                label="Direction"
                onChange={handleChange}
                helperText={
                  (dirExists && 'Direction exists.') ||
                  (dirEmpty && 'Cannot be empty.')
                }
              />
              <TextField
                size="small"
                name="statement"
                value={statement}
                error={statEmpty || statExists}
                required
                fullWidth
                label="Statement"
                onChange={handleChange}
                helperText={
                  (statExists && 'Statement exists.') ||
                  (statEmpty && 'Cannot be empty.')
                }
              />
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Section>
  );
};

Directions.propTypes = {};

export default Directions;
