import * as React from "react";
import { Box, Container, Grid2 as Grid, Typography } from "@mui/material";
// import StatusBarSpinner from "@renderer/components/main/StatusBarSpinner";
import { Item } from "@renderer/components/ui/item";
import QuickLinks from "@renderer/components/main/navigation";
import MainSearch from "@renderer/components/main/searchbar";
import ActivationStatus from "@renderer/components/main/notice";
// import useKeyboardShortcuts from "../common/hooks/useKeyboardShortcuts";

 
const Main = () => {
  // useKeyboardShortcuts([
  //     {key: 's', action: () => console.log('s presses')},
  // ]);

  //   const { textFormat } = useDateFormatter();

  return (
    <Container sx={{ overflow: "auto" }}>
      <ActivationStatus />
      <Grid container spacing={2}>
        <Grid size={{ xs: 5, lg: 6 }}>
          <Item>
            <MainSearch />
          </Item>
        </Grid>
        <Grid size={{ xs: 5, lg: 6 }}>
          <Item>
            <QuickLinks />
          </Item>
        </Grid>
        {/* <StatusBarSpinner /> */}
      </Grid>
      <Box
        sx={{
          position: "fixed",
          width: "100%",
          height: 25,
          bottom: 0,
          right: 0,
          px: 1,
          bgcolor: "#0056b3",
        }}
      >
        <Typography
          color="text.secondary"
          variant="subtitle2"
          sx={{ lineHeight: "25px" }}
        >
          {/* {textFormat.format(new Date()).replace("at", "|")} */}
        </Typography>
      </Box>
    </Container>
  );
};

export default Main;
