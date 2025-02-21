import {
  BookOutlined,
  CurrencyExchangeOutlined,
  DescriptionOutlined,
  History,
  LabelOutlined,
  NoteOutlined,
  PersonAddOutlined,
  PersonOutlineOutlined,
} from "@mui/icons-material";
import {
  Box,
  Button,
  CSSObject,
  Grid2,
  styled,
  Theme,
  Typography,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useAppSelector } from "@renderer/lib/redux-hooks";

const styles = (theme: Theme): CSSObject => ({
  display: "flex",
  justifyContent: "center",
  flexDirection: "column",
  whiteSpace: "nowrap",
  textTransform: "inherit",
  alignItems: "center",
  fontSize: theme.typography.pxToRem(16),
  width: "100%",
  maxWidth: theme.spacing(17),
  height: theme.spacing(14),
  borderColor: grey[600],
  "&:hover": {
    borderColor: theme.palette.mode === "dark" ? "#90caf9" : "#1976d2",
    backgroundColor: "rgba(144, 202, 249, 0.08)",
  },
});

const CustomButton = styled(Button)(({ theme }) => styles(theme));

const QuickLinks = () => {
  const { status } = useAppSelector((state) => state.activation);

  return (
    <Box
      sx={{
        px: 3,
        pb: 3,
        pt: 2,
        borderRadius: 3,
      }}
    >
      <Typography variant="h5" sx={{ pb: 2 }} component="div">
        Quick Links
      </Typography>
      <Grid2
        container
        spacing={2}
        justifyContent="space-around"
        alignItems="center"
      >
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/dispensing/patients"
            variant="outlined"
            color="inherit"
          >
            <PersonOutlineOutlined sx={{ fontSize: 50, mb: 0.3 }} />
            Patients
          </CustomButton>
        </Grid2>

        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/transactions/history"
            variant="outlined"
            color="inherit"
          >
            <History sx={{ fontSize: 50, mb: 0.3 }} />
            History
          </CustomButton>
        </Grid2>
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/dispensing/patients/manage/add"
            variant="outlined"
            color="inherit"
          >
            <PersonAddOutlined sx={{ fontSize: 50, mb: 0.3 }} />
            New Patients
          </CustomButton>
        </Grid2>
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/dispensing/quotation"
            variant="outlined"
            color="inherit"
          >
            <NoteOutlined sx={{ fontSize: 50, mb: 0.3 }} />
            Quotation
          </CustomButton>
        </Grid2>
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/dispensing/alter-script"
            variant="outlined"
            color="inherit"
          >
            <DescriptionOutlined sx={{ fontSize: 50, mb: 0.3 }} />
            Alter Script
          </CustomButton>
        </Grid2>
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/general/labels"
            variant="outlined"
            color="inherit"
          >
            <LabelOutlined sx={{ fontSize: 55 }} />
            Labels
          </CustomButton>
        </Grid2>
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            onClick={() => {
              // handleModal({
              //     show: 'modal.read_Z',
              // })
            }}
            variant="outlined"
            color="inherit"
          >
            <BookOutlined sx={{ fontSize: 50, mb: 0.3 }} />Z Read
          </CustomButton>
        </Grid2>
        <Grid2 size={3}>
          <CustomButton
            disabled={!status}
            href="/transactions/pos/tender"
            variant="outlined"
            color="inherit"
          >
            <CurrencyExchangeOutlined sx={{ fontSize: 50, mb: 0.3 }} />
            POS
          </CustomButton>
        </Grid2>
      </Grid2>
    </Box>
  );
};

export default QuickLinks;
