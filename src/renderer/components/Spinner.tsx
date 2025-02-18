import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

const Spinner = () => (
  <Box
    sx={{
      display: "flex",
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: 'translate("-50%","-50%")',
    }}
  >
    <CircularProgress size={55} thickness={3.5} />
  </Box>
);

export default Spinner;
