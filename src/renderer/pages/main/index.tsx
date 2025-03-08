import * as React from "react";
import {Container, Grid2 as Grid} from "@mui/material";
// import StatusBarSpinner from "@components/main/StatusBarSpinner";
import {Item} from "@components/ui/item";
import QuickLinks from "@components/main/navigation";
import MainSearch from "@components/main/searchbar";
import ActivationStatus from "@components/main/notice";
import StatusBar from "@components/layout/statusBar";
// import useKeyboardShortcuts from "../common/hooks/useKeyboardShortcuts";


const Main = () => {
   // useKeyboardShortcuts([
   //     {key: 's', action: () => console.log('s presses')},
   // ]);

   //   const { textFormat } = useDateFormatter();

   return (
      <Container sx={{overflow: "auto"}}>
         <ActivationStatus/>
         <Grid container spacing={2}>
            <Grid size={{xs: 5, lg: 6}}>
               <Item>
                  <MainSearch/>
               </Item>
            </Grid>
            <Grid size={{xs: 5, lg: 6}}>
               <Item>
                  <QuickLinks/>
               </Item>
            </Grid>
            {/* <StatusBarSpinner /> */}
         </Grid>
         <StatusBar/>
      </Container>
   );
};

export default Main;
