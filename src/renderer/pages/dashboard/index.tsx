import * as React from "react";
import {useState} from "react";
import {
   Box,
   Button,
   Chip,
   Container,
   Divider,
   Grid,
   IconButton,
   List,
   ListItem,
   ListItemText,
   Paper,
   Stack,
   Tab,
   Tabs,
   Tooltip,
   Typography,
   useTheme,
} from "@mui/material";
import {
   Assignment as AssignmentIcon,
   ClearOutlined as ClearIcon,
   DescriptionOutlined as PageIcon,
   LocalPharmacy as LocalPharmacyIcon,
   MedicationOutlined as MedicationIcon,
   PersonOutlineOutlined as PatientIcon,
   RestoreOutlined as HistoryIcon,
   RocketLaunch,
   Search as SearchIcon,
   Warning as WarningIcon,
} from "@mui/icons-material";
import MainSearch from "@components/dashboard/searchbar";
import ActivationStatus from "@components/dashboard/notice";
import {useAppSelector} from "@renderer/lib/redux-hooks";
import {DashboardCard} from "@components/dashboard/card";
import QuickLinks from "@components/dashboard/navigation";
import {useSearchHistory} from "@lib/hooks/useSearchHistory";

// Tab panel component for recent searches
function TabPanel(props: { children: React.ReactNode, value: number, index: number }) {
   const {children, value, index, ...other} = props;

   return (
      <div
         role="tabpanel"
         hidden={value !== index}
         id={`search-tab-panel-${index}`}
         aria-labelledby={`search-tab-${index}`}
         {...other}
      >
         {value === index && <Box sx={{pt: 2}}>{children}</Box>}
      </div>
   );
}

const RecentSearches = () => {
   const [tabValue, setTabValue] = useState(0);
   const theme = useTheme();
   const {searchHistory, clearHistoryItem, clearAllHistory} = useSearchHistory(['drugs', 'patients', 'pages']);

   const handleTabChange = (_: unknown, newValue: number) => {
      setTabValue(newValue);
   };

   const renderSearchTiles = (searches: {
      id: number,
      timestamp: string;
      term: string
   }[], type: 'drugs' | 'patients' | 'pages') => {
      return searches.length > 0 ? (
         <Box>
            <Grid container spacing={2} sx={{px: 2, pb: 2}}>
               {searches.map((search) => (
                  <Grid size={{xs: 12, sm: 6, md: 4}} key={search.id}>
                     <Paper
                        elevation={1}
                        sx={{
                           p: 2,
                           display: "flex",
                           flexDirection: "column",
                           justifyContent: "space-between",
                           height: "100%",
                           position: "relative",
                           "&:hover": {boxShadow: 3},
                        }}
                     >
                        <Box>
                           <Typography
                              variant="body1"
                              color={theme.palette.primary.main}
                              fontWeight="medium"
                              gutterBottom
                           >
                              {search.term}
                           </Typography>
                           <Typography variant="caption" color="text.secondary">
                              {search.timestamp}
                           </Typography>
                        </Box>
                        <Box sx={{mt: 1, textAlign: "right"}}>
                           <Tooltip title="Remove from history">
                              <IconButton
                                 size="small"
                                 onClick={() => clearHistoryItem(type, search.id)}
                                 sx={{position: "absolute", top: 8, right: 8}}
                              >
                                 <ClearIcon fontSize="small"/>
                              </IconButton>
                           </Tooltip>
                        </Box>
                     </Paper>
                  </Grid>
               ))}
            </Grid>
         </Box>
      ) : (
         <Typography variant="body2" color="text.secondary" sx={{py: 2, textAlign: "center"}}>
            No recent searches
         </Typography>
      );
   };

   return (
      <Box sx={{width: "100%"}}>
         <Stack direction="row" justifyContent="space-between"
                sx={{borderBottom: 1, height: 'fit-content', pr: 2, borderColor: "divider"}}>
            <Tabs
               value={tabValue}
               onChange={handleTabChange}
               aria-label="recent searches tabs"
               variant="standard"
            >
               <Tab
                  icon={<MedicationIcon fontSize="small"/>}
                  iconPosition="start"
                  label="Drugs"
               />
               <Tab
                  icon={<PatientIcon fontSize="small"/>}
                  iconPosition="start"
                  label="Patients"
               />
               <Tab
                  icon={<PageIcon fontSize="small"/>}
                  iconPosition="start"
                  label="Pages"
               />
            </Tabs>
            <Box sx={{display: "flex", alignItems: "center"}}>
               <Button
                  size="small"
                  onClick={() => clearAllHistory((['drugs', 'patients', 'pages'] as ('drugs' | 'patients' | 'pages')[])[tabValue])}
                  startIcon={<ClearIcon/>}
               >
                  Clear All
               </Button>
            </Box>
         </Stack>
         <TabPanel value={tabValue} index={0}>
            {renderSearchTiles(searchHistory.drugs, "drugs")}
         </TabPanel>
         <TabPanel value={tabValue} index={1}>
            {renderSearchTiles(searchHistory.patients, "patients")}
         </TabPanel>
         <TabPanel value={tabValue} index={2}>
            {renderSearchTiles(searchHistory.pages, "pages")}
         </TabPanel>
      </Box>
   );
};

// Custom hook to manage search history (to avoid prop drilling)

const Main = () => {
   const {status} = useAppSelector((state) => state.activation);

   // Mock data for demonstration purposes
   const [pendingPrescriptions] = useState(7);
   const [lowStockItems] = useState([
      {id: 1, name: "Amoxicillin 500mg", count: 15, threshold: 20},
      {id: 2, name: "Metformin 850mg", count: 8, threshold: 20},
      {id: 3, name: "Salbutamol Inhaler", count: 5, threshold: 10},
   ]);
   const [upcomingRefills] = useState([
      {id: 101, patientName: "James Wilson", medication: "Lisinopril 10mg", dueDate: "Mar 12"},
      {id: 102, patientName: "Sarah Johnson", medication: "Atorvastatin 20mg", dueDate: "Mar 13"},
      {id: 103, patientName: "Robert Davis", medication: "Levothyroxine 100mcg", dueDate: "Mar 14"},
   ]);

   return (
      <Container sx={{overflow: "auto", py: 2}}>
         <ActivationStatus/>
         <Grid container spacing={3}>
            {/* Search Bar with Recent Searches */}
            <Grid size={{xs: 6, md: 6}}>
               <DashboardCard title="Patient, Drug & Page Search" icon={<SearchIcon color="primary"/>}>
                  <Box sx={{mb: 2}}>
                     <MainSearch/>
                  </Box>

                  <Box sx={{display: "flex", alignItems: "center", mb: 1.5, mt: 2}}>
                     <HistoryIcon fontSize="small" color="action" sx={{mr: 1}}/>
                     <Typography variant="subtitle2" color="text.secondary">
                        Recent Searches
                     </Typography>
                  </Box>

                  <Paper elevation={3}>
                     <RecentSearches/>
                  </Paper>
               </DashboardCard>
            </Grid>

            {/* Quick Links */}
            <Grid size={{xs: 6, md: 6}}>
               <DashboardCard title="Quick links" icon={<RocketLaunch color="primary"/>}>
                  <QuickLinks/>
               </DashboardCard>
            </Grid>

            {/* Pending Prescriptions */}
            <Grid size={{xs: 12, md: 4}}>
               <DashboardCard title="Pending Prescriptions" icon={<AssignmentIcon color="primary"/>}>
                  <Box
                     sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "column",
                        py: 2,
                        flex: 1,
                     }}
                  >
                     <Typography variant="h3" color="primary" sx={{mb: 1}}>
                        {pendingPrescriptions}
                     </Typography>
                     <Typography variant="body2" color="text.secondary" sx={{mb: 3}}>
                        Prescriptions waiting to be processed
                     </Typography>
                     <Button
                        variant="contained"
                        color="primary"
                        href="/dispensing/queue"
                        disabled={!status}
                        fullWidth
                     >
                        Process Queue
                     </Button>
                  </Box>
               </DashboardCard>
            </Grid>

            {/* Low Stock Items */}
            <Grid size={{xs: 12, md: 4}}>
               <DashboardCard title="Low Stock Alert" icon={<WarningIcon color="warning"/>}>
                  <Box sx={{flex: 1, display: "flex", flexDirection: "column"}}>
                     <List dense sx={{flex: 1}}>
                        {lowStockItems.map((item, index) => (
                           <React.Fragment key={item.id}>
                              <ListItem>
                                 <ListItemText
                                    primary={item.name}
                                    secondary={`Current: ${item.count} | Threshold: ${item.threshold}`}
                                 />
                                 <Chip label="Low" color="error" size="small" variant="outlined"/>
                              </ListItem>
                              {index !== lowStockItems.length - 1 && <Divider/>}
                           </React.Fragment>
                        ))}
                     </List>
                     <Box sx={{mt: 2, display: "flex", justifyContent: "center"}}>
                        <Button
                           variant="outlined"
                           color="primary"
                           href="/inventory/reorder"
                           disabled={!status}
                        >
                           Reorder Items
                        </Button>
                     </Box>
                  </Box>
               </DashboardCard>
            </Grid>

            {/* Upcoming Refills */}
            <Grid size={{xs: 12, md: 4}}>
               <DashboardCard title="Upcoming Refills" icon={<LocalPharmacyIcon color="primary"/>}>
                  <Box sx={{flex: 1, display: "flex", flexDirection: "column"}}>
                     <List dense sx={{flex: 1}}>
                        {upcomingRefills.map((refill, index) => (
                           <React.Fragment key={refill.id}>
                              <ListItem>
                                 <ListItemText
                                    primary={refill.patientName}
                                    secondary={refill.medication}
                                 />
                                 <Chip
                                    label={`Due: ${refill.dueDate}`}
                                    color="info"
                                    size="small"
                                    variant="outlined"
                                 />
                              </ListItem>
                              {index !== upcomingRefills.length - 1 && <Divider/>}
                           </React.Fragment>
                        ))}
                     </List>
                     <Box sx={{mt: 2, display: "flex", justifyContent: "center"}}>
                        <Button
                           variant="outlined"
                           color="primary"
                           href="/dispensing/refills"
                           disabled={!status}
                        >
                           View All Refills
                        </Button>
                     </Box>
                  </Box>
               </DashboardCard>
            </Grid>

            {/* Analytics Cards */}
            <Grid size={{xs: 12, md: 6}}>
               <DashboardCard title="Today's Stats" icon={<AssignmentIcon color="primary"/>}>
                  <Grid container spacing={2} sx={{flex: 1}}>
                     <Grid size={6}>
                        <Paper
                           elevation={0}
                           sx={{
                              p: 2,
                              textAlign: "center",
                              backgroundColor: "rgba(25, 118, 210, 0.08)",
                              borderRadius: 2,
                              height: "100%",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                           }}
                        >
                           <Typography variant="h4" color="primary.main">
                              23
                           </Typography>
                           <Typography variant="body2" color="text.secondary">
                              Prescriptions Filled
                           </Typography>
                        </Paper>
                     </Grid>
                     <Grid size={6}>
                        <Paper
                           elevation={0}
                           sx={{
                              p: 2,
                              textAlign: "center",
                              backgroundColor: "rgba(76, 175, 80, 0.08)",
                              borderRadius: 2,
                              height: "100%",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                           }}
                        >
                           <Typography variant="h4" color="success.main">
                              17
                           </Typography>
                           <Typography variant="body2" color="text.secondary">
                              Patients Served
                           </Typography>
                        </Paper>
                     </Grid>
                  </Grid>
               </DashboardCard>
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
               <DashboardCard title="Expiring Medications" icon={<WarningIcon color="warning"/>}>
                  <List dense sx={{flex: 1}}>
                     <ListItem>
                        <ListItemText
                           primary="Insulin Novolog - Refrigerator 2"
                           secondary="Batch: B45293"
                        />
                        <Chip
                           label="Expires in 7 days"
                           color="warning"
                           size="small"
                           variant="outlined"
                        />
                     </ListItem>
                     <Divider/>
                     <ListItem>
                        <ListItemText
                           primary="Gentamicin Eye Drops - Shelf C3"
                           secondary="Batch: G78901"
                        />
                        <Chip
                           label="Expires in 10 days"
                           color="warning"
                           size="small"
                           variant="outlined"
                        />
                     </ListItem>
                  </List>
                  <Box sx={{mt: 2, display: "flex", justifyContent: "center"}}>
                     <Button
                        variant="outlined"
                        color="primary"
                        href="/inventory/expiring"
                        disabled={!status}
                     >
                        View All
                     </Button>
                  </Box>
               </DashboardCard>
            </Grid>
         </Grid>
      </Container>
   );
};

export default Main;