import * as React from "react";
import { useState } from "react";
import {
   Container,
   Grid2 as Grid,
   Typography,
   Paper,
   Box,
   List,
   ListItem,
   ListItemText,
   Divider,
   Chip,
   Button,
   useTheme,
   Tabs,
   Tab,
   IconButton,
   Tooltip
} from "@mui/material";
import {
   Assignment as AssignmentIcon,
   LocalPharmacy as LocalPharmacyIcon,
   Warning as WarningIcon,
   Search as SearchIcon,
   RestoreOutlined as HistoryIcon,
   MedicationOutlined as MedicationIcon,
   PersonOutlineOutlined as PatientIcon,
   DescriptionOutlined as PageIcon,
   ClearOutlined as ClearIcon
} from "@mui/icons-material";
import { Item } from "@components/ui/item";
import QuickLinks from "@components/main/navigation";
import MainSearch from "@components/main/searchbar";
import ActivationStatus from "@components/main/notice";
import StatusBar from "@components/layout/statusBar";
import { useAppSelector } from "@renderer/lib/redux-hooks";
// import StatusBarSpinner from "@components/main/StatusBarSpinner";
// import useKeyboardShortcuts from "../common/hooks/useKeyboardShortcuts";

const DashboardCard = ({ title, icon, children }) => {
   const theme = useTheme();

   return (
      <Paper
         elevation={1}
         sx={{
            p: 2,
            borderRadius: 2,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            border: `1px solid ${theme.palette.divider}`
         }}
      >
         <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, pb: 1, borderBottom: `1px solid ${theme.palette.divider}` }}>
            {icon}
            <Typography variant="h6" component="h2" sx={{ ml: 1 }}>
               {title}
            </Typography>
         </Box>
         {children}
      </Paper>
   );
};

// Tab panel component for recent searches
function TabPanel(props) {
   const { children, value, index, ...other } = props;

   return (
      <div
         role="tabpanel"
         hidden={value !== index}
         id={`search-tabpanel-${index}`}
         aria-labelledby={`search-tab-${index}`}
         {...other}
      >
         {value === index && (
            <Box sx={{ pt: 2 }}>
               {children}
            </Box>
         )}
      </div>
   );
}

const RecentSearches = () => {
   const [tabValue, setTabValue] = useState(0);
   const theme = useTheme();

   // Mock data for recent searches
   const recentSearches = {
      drugs: [
         { id: 1, term: "Atorvastatin", timestamp: "10:23 AM" },
         { id: 2, term: "Metformin 500mg", timestamp: "Yesterday" },
         { id: 3, term: "Lisinopril 20mg", timestamp: "Yesterday" },
      ],
      patients: [
         { id: 1, term: "Rodriguez, Maria", timestamp: "11:05 AM" },
         { id: 2, term: "Smith, John", timestamp: "09:30 AM" },
         { id: 3, term: "Williams, Robert", timestamp: "Yesterday" },
      ],
      pages: [
         { id: 1, term: "Inventory Management", timestamp: "08:45 AM" },
         { id: 2, term: "Insurance Claims", timestamp: "Yesterday" },
         { id: 3, term: "Prescription Reports", timestamp: "Mar 10" },
      ],
   };

   const handleTabChange = (event, newValue) => {
      setTabValue(newValue);
   };

   const handleClearSearch = (categoryIndex, searchId) => {
      // In a real app, this would remove the search from history
      console.log(`Clearing search ${searchId} from category ${categoryIndex}`);
   };

   const handleClearAllSearches = (categoryIndex) => {
      // In a real app, this would clear all searches in the category
      console.log(`Clearing all searches from category ${categoryIndex}`);
   };

   const renderSearchList = (searches, categoryIndex) => {
      return searches.length > 0 ? (
         <>
            <List dense>
               {searches.map((search, index) => (
                  <React.Fragment key={search.id}>
                     <ListItem
                        secondaryAction={
                           <Tooltip title="Remove from history">
                              <IconButton
                                 edge="end"
                                 size="small"
                                 onClick={() => handleClearSearch(categoryIndex, search.id)}
                              >
                                 <ClearIcon fontSize="small" />
                              </IconButton>
                           </Tooltip>
                        }
                        sx={{ cursor: 'pointer' }}
                     >
                        <ListItemText
                           primary={search.term}
                           secondary={search.timestamp}
                           primaryTypographyProps={{
                              color: theme.palette.primary.main,
                              fontWeight: 'medium'
                           }}
                        />
                     </ListItem>
                     {index !== searches.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
               ))}
            </List>
            <Box sx={{ mt: 1, display: 'flex', justifyContent: 'flex-end' }}>
               <Button
                  size="small"
                  onClick={() => handleClearAllSearches(categoryIndex)}
                  startIcon={<ClearIcon />}
               >
                  Clear All
               </Button>
            </Box>
         </>
      ) : (
         <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
            No recent searches
         </Typography>
      );
   };

   return (
      <Box sx={{ width: '100%' }}>
         <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
               value={tabValue}
               onChange={handleTabChange}
               aria-label="recent searches tabs"
               variant="fullWidth"
            >
               <Tab
                  icon={<MedicationIcon fontSize="small" />}
                  iconPosition="start"
                  label="Drugs"
                  id="search-tab-0"
                  aria-controls="search-tabpanel-0"
               />
               <Tab
                  icon={<PatientIcon fontSize="small" />}
                  iconPosition="start"
                  label="Patients"
                  id="search-tab-1"
                  aria-controls="search-tabpanel-1"
               />
               <Tab
                  icon={<PageIcon fontSize="small" />}
                  iconPosition="start"
                  label="Pages"
                  id="search-tab-2"
                  aria-controls="search-tabpanel-2"
               />
            </Tabs>
         </Box>
         <TabPanel value={tabValue} index={0}>
            {renderSearchList(recentSearches.drugs, 0)}
         </TabPanel>
         <TabPanel value={tabValue} index={1}>
            {renderSearchList(recentSearches.patients, 1)}
         </TabPanel>
         <TabPanel value={tabValue} index={2}>
            {renderSearchList(recentSearches.pages, 2)}
         </TabPanel>
      </Box>
   );
};

const Main = () => {
   const { status } = useAppSelector((state) => state.activation);

   // Mock data for demonstration purposes
   const [pendingPrescriptions, setPendingPrescriptions] = useState(7);
   const [lowStockItems, setLowStockItems] = useState([
      { id: 1, name: "Amoxicillin 500mg", count: 15, threshold: 20 },
      { id: 2, name: "Metformin 850mg", count: 8, threshold: 20 },
      { id: 3, name: "Salbutamol Inhaler", count: 5, threshold: 10 }
   ]);

   const [upcomingRefills, setUpcomingRefills] = useState([
      { id: 101, patientName: "James Wilson", medication: "Lisinopril 10mg", dueDate: "Mar 12" },
      { id: 102, patientName: "Sarah Johnson", medication: "Atorvastatin 20mg", dueDate: "Mar 13" },
      { id: 103, patientName: "Robert Davis", medication: "Levothyroxine 100mcg", dueDate: "Mar 14" }
   ]);

   return (
      <Container sx={{ overflow: "auto", py: 2 }}>
         <ActivationStatus />

         <Grid container spacing={3}>
            {/* Search Bar with Recent Searches - Full Width */}
            <Grid size={5}>
               <DashboardCard
                  title="Patient, Drug & Page Search"
                  icon={<SearchIcon color="primary" />}
               >
                  <Box sx={{ mb: 2 }}>
                     <MainSearch />
                  </Box>

                  <Box sx={{
                     display: 'flex',
                     alignItems: 'center',
                     mb: 1.5,
                     mt: 2
                  }}>
                     <HistoryIcon
                        fontSize="small"
                        color="action"
                        sx={{ mr: 1 }}
                     />
                     <Typography variant="subtitle2" color="text.secondary">
                        Recent Searches
                     </Typography>
                  </Box>

                  <Paper
                     variant="outlined"
                     sx={{
                        borderRadius: 1,
                        mb: 1
                     }}
                  >
                     <RecentSearches />
                  </Paper>
               </DashboardCard>
            </Grid>

            {/* Quick Links - Full Width */}
            <Grid size={5}>
               <DashboardCard
                  title="Patient, Drug & Page Search"
                  icon={<SearchIcon color="primary" />}
               >
                  <Box sx={{ mb: 2 }}>
                     <MainSearch />
                  </Box>

                  <Box sx={{
                     display: 'flex',
                     alignItems: 'center',
                     mb: 1.5,
                     mt: 2
                  }}>
                     <HistoryIcon
                        fontSize="small"
                        color="action"
                        sx={{ mr: 1 }}
                     />
                     <Typography variant="subtitle2" color="text.secondary">
                        Recent Searches
                     </Typography>
                  </Box>

                  <Paper
                     variant="outlined"
                     sx={{
                        borderRadius: 1,
                        mb: 1
                     }}
                  >
                     <RecentSearches />
                  </Paper>
               </DashboardCard>
            </Grid>

            {/* Pending Prescriptions */}
            <Grid size={{ xs: 12, md: 4 }}>
               <DashboardCard
                  title="Pending Prescriptions"
                  icon={<AssignmentIcon color="primary" />}
               >
                  <Box sx={{
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                     flexDirection: 'column',
                     py: 2,
                     flex: 1
                  }}>
                     <Typography variant="h3" color="primary" sx={{ mb: 1 }}>
                        {pendingPrescriptions}
                     </Typography>
                     <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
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
            <Grid size={{ xs: 12, md: 4 }}>
               <DashboardCard
                  title="Low Stock Alert"
                  icon={<WarningIcon color="warning" />}
               >
                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                     <List dense sx={{ flex: 1 }}>
                        {lowStockItems.map((item, index) => (
                           <React.Fragment key={item.id}>
                              <ListItem>
                                 <ListItemText
                                    primary={item.name}
                                    secondary={`Current: ${item.count} | Threshold: ${item.threshold}`}
                                 />
                                 <Chip
                                    label="Low"
                                    color="error"
                                    size="small"
                                    variant="outlined"
                                 />
                              </ListItem>
                              {index !== lowStockItems.length - 1 && <Divider />}
                           </React.Fragment>
                        ))}
                     </List>
                     <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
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
            <Grid size={{ xs: 12, md: 4 }}>
               <DashboardCard
                  title="Upcoming Refills"
                  icon={<LocalPharmacyIcon color="primary" />}
               >
                  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                     <List dense sx={{ flex: 1 }}>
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
                              {index !== upcomingRefills.length - 1 && <Divider />}
                           </React.Fragment>
                        ))}
                     </List>
                     <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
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

            {/* Analytics Cards - Optional */}
            <Grid size={{ xs: 12, md: 6 }}>
               <DashboardCard
                  title="Today's Stats"
                  icon={<AssignmentIcon color="primary" />}
               >
                  <Grid container spacing={2} sx={{ flex: 1 }}>
                     <Grid size={6}>
                        <Paper
                           elevation={0}
                           sx={{
                              p: 2,
                              textAlign: 'center',
                              backgroundColor: 'rgba(25, 118, 210, 0.08)',
                              borderRadius: 2,
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center'
                           }}
                        >
                           <Typography variant="h4" color="primary.main">23</Typography>
                           <Typography variant="body2" color="text.secondary">Prescriptions Filled</Typography>
                        </Paper>
                     </Grid>
                     <Grid size={6}>
                        <Paper
                           elevation={0}
                           sx={{
                              p: 2,
                              textAlign: 'center',
                              backgroundColor: 'rgba(76, 175, 80, 0.08)',
                              borderRadius: 2,
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center'
                           }}
                        >
                           <Typography variant="h4" color="success.main">17</Typography>
                           <Typography variant="body2" color="text.secondary">Patients Served</Typography>
                        </Paper>
                     </Grid>
                  </Grid>
               </DashboardCard>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
               <DashboardCard
                  title="Expiring Medications"
                  icon={<WarningIcon color="warning" />}
               >
                  <List dense sx={{ flex: 1 }}>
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
                     <Divider />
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
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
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

         <StatusBar />
      </Container>
   );
};

export default Main;