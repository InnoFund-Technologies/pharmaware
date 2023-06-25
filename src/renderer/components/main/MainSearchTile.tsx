import {
  Box,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from '@mui/material';
import { Close, History, PushPinOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../util/reduxHooks';
import MainSearch from './MainSearch';
import pages from './pages.json';
import {useStableSort} from "@renderer/context/UtilityProvider";

const MainSearchTile = () => {
  const navigate = useNavigate();
  const { drugs, patients } = useAppSelector((state) => state);
  const {stableSort} = useStableSort();

  //* handle deletion of pinned drugs
  const handlePinDelete = () => {
      // empty
  };

  return (
    <Paper
      sx={{
        px: 3,
        pb: 2,
        height: '100%',
        borderRadius: 3,
        boxShadow: ({ palette }) => (palette.mode === 'dark' ? 4 : 2),
      }}
    >
      <MainSearch
        data={[...drugs, ...patients, ...stableSort(pages, 'asc', 'pageName')]}
      />
      <Box
        sx={{
          background: ({ palette }) => palette.background.paper,
          p: 2,
          borderRadius: 3,
        }}
      >
        <Typography
          component={Stack}
          direction="row"
          sx={{
            mb: 0.5,
            color: 'text.secondary',
            alignItems: 'center',
          }}
          variant="body2"
        >
          <PushPinOutlined sx={{ my: 1, mr: 1, fontSize: 18 }} />
          Pinned
        </Typography>
        <TableContainer
          sx={{
            maxHeight: 186,
            '&::-webkit-scrollbar': {
              width: '0.4rem',
              backgroundColor: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'transparent',
            },
            '&:hover': {
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#888',
              },
            },
          }}
        >
          <Table size="small">
            <TableBody>
              {[{ code: 2, tradeName: 'Calyzid' }].map(
                ({ code, tradeName }) => (
                  <TableRow
                    key={code}
                    hover
                    sx={{
                      '&:last-child td, &:last-child th': {
                        border: 0,
                      },
                      cursor: 'pointer',
                    }}
                  >
                    <TableCell
                      onClick={() => navigate(`dispensing/quotation/${code}`)}
                    >
                      <Stack direction="row" alignItems="center">
                        <History sx={{ mr: 2, fontSize: 20 }} />
                        <Typography
                          sx={{
                            mr: 2,
                            textTransform: 'capitalize',
                          }}
                          variant="body2"
                        >
                          {tradeName}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell padding="checkbox">
                      <IconButton
                        size="small"
                        sx={{ fontSize: 20 }}
                        onClick={() => handlePinDelete()}
                      >
                        <Close fontSize="inherit" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Paper>
  );
};

export default MainSearchTile;
