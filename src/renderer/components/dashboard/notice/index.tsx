import Backdrop from "@mui/material/Backdrop";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid2";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { useAppSelector } from "@renderer/lib/redux-hooks";

export default function ActivationStatus() {
  const { status } = useAppSelector((state) => state.activation);

  if (status) {
    return <div />;
  }

  return (
    <Backdrop open={!status} sx={{ zIndex: 10, backdropFilter: "blur(1px)" }}>
      <Paper
        elevation={2}
        sx={{
          borderLeft: ({ palette }) => `5px solid ${palette.error.main}`,
          mb: 2,
          borderRadius: 4,
        }}
      >
        <Grid container p={2}>
          <Grid size={4}>
            <Typography variant="h6">Dispenseware is not activated!</Typography>
            <Typography variant="body2" color="text.secondary">
              Please add a valid licence to activate
            </Typography>
          </Grid>
          <Grid
            size={8}
            container
            alignItems="center"
            justifyContent="flex-end"
          >
            <TextField
              size="small"
              variant="outlined"
              autoFocus
              placeholder="Enter your liscence key"
              color="success"
            />
            <span>
              <Button sx={{ ml: 2 }} variant="contained" color="primary">
                Activate
              </Button>
            </span>
          </Grid>
        </Grid>
      </Paper>
    </Backdrop>
  );
}
