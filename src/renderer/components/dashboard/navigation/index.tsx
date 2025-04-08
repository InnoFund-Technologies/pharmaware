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
import {Button, Grid, styled,} from "@mui/material";
import {grey} from "@mui/material/colors";
import {useAppSelector} from "@renderer/lib/redux-hooks";


const CustomButton = styled(Button)(({theme}) => ({
   display: "flex",
   justifyContent: "center",
   flexDirection: "column",
   whiteSpace: "nowrap",
   textTransform: "inherit",
   alignItems: "center",
   fontSize: theme.typography.pxToRem(16),
   width: "100%",
   margin: "0 auto",
   maxWidth: theme.spacing(18),
   height: theme.spacing(16),
   borderColor: grey[600],
   "&:hover": {
      borderColor: theme.palette.mode === "dark" ? "#90caf9" : "#1976d2",
      backgroundColor: "rgba(144, 202, 249, 0.08)",
   },
}));

const QuickLinks = () => {
   const {status} = useAppSelector((state) => state.activation);

   return (
      <Grid
         container
         spacing={2}
         columns={{xs: 12, xl: 10}}
      >
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               href="/dispensing/patients"
               variant="outlined"
               color="inherit"
            >
               <PersonOutlineOutlined sx={{fontSize: 50, mb: 0.3}}/>
               Patients
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               // href="/transactions/history"
               variant="outlined"
               color="inherit"
               onClick={() => {
                  window.electron.auth('verify-token').then(console.log)
               }}
            >
               <History sx={{fontSize: 50, mb: 0.3}}/>
               History
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               href="/dispensing/patients/manage/add"
               variant="outlined"
               color="inherit"
            >
               <PersonAddOutlined sx={{fontSize: 50, mb: 0.3}}/>
               New Patients
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               href="/dispensing/quotation"
               variant="outlined"
               color="inherit"
            >
               <NoteOutlined sx={{fontSize: 50, mb: 0.3}}/>
               Quotation
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               href="/dispensing/alter-script"
               variant="outlined"
               color="inherit"
            >
               <DescriptionOutlined sx={{fontSize: 50, mb: 0.3}}/>
               Alter Script
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               href="/general/labels"
               variant="outlined"
               color="inherit"
            >
               <LabelOutlined sx={{fontSize: 55}}/>
               Labels
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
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
               <BookOutlined sx={{fontSize: 50, mb: 0.3}}/>Z Read
            </CustomButton>
         </Grid>
         <Grid size={{xs: 4, lg: 3, xl: 2}}>
            <CustomButton
               disabled={!status}
               href="/transactions/point-of-sale"
               variant="outlined"
               color="inherit"
            >
               <CurrencyExchangeOutlined sx={{fontSize: 50, mb: 0.3}}/>
               POS
            </CustomButton>
         </Grid>
      </Grid>
   );
};

export default QuickLinks;
