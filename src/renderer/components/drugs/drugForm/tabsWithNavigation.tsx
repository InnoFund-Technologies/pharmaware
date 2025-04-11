import * as React from 'react';
import { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import { Tabs, Tab, Box, Paper } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';

interface TabDefinition {
   name: string;
   id: string;
}

interface TabsContextType {
   activeTab: number;
   setActiveTab: (index: number) => void;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

interface Props {
   children: ReactNode;
   tabs: TabDefinition[];
}

export default function TabsWithNavigation({ children, tabs }: Props) {
   const [activeTab, setActiveTab] = useState(0);
   const location = useLocation();
   const navigate = useNavigate();

   useEffect(() => {
      const searchParams = new URLSearchParams(location.search);
      const tabFromUrl = searchParams.get('tab');
      const validTab = tabs.find((tab) => tab.id === tabFromUrl);
      const newIndex = validTab ? tabs.findIndex((tab) => tab.id === validTab.id) : 0;
      setActiveTab(newIndex);
      navigate(`?tab=${validTab ? validTab.id : tabs[0].id}`, { replace: true });
   }, [location.search, navigate, tabs]);

   const handleTabChange = (_: unknown, newValue: number) => {
      setActiveTab(newValue);
      navigate(`?tab=${tabs[newValue].id}`);
   };

   return (
      <TabsContext.Provider value={{ activeTab, setActiveTab }}>
         <Paper elevation={1} sx={{ mt: 3 }}>
            <Tabs
               value={activeTab}
               onChange={handleTabChange}
               sx={{
                  borderBottom: 1,
                  borderColor: 'divider',
                  '& .MuiTab-root': { minWidth: 'auto', px: 3 },
               }}
            >
               {tabs.map((tab) => (
                  <Tab key={tab.id} label={tab.name} />
               ))}
            </Tabs>
            <Box sx={{ p: 3 }}>{children}</Box>
         </Paper>
      </TabsContext.Provider>
   );
}

interface TabPanelProps {
   children: ReactNode;
   index: number;
}

export function TabPanel({ children, index }: TabPanelProps) {
   const context = useContext(TabsContext);
   if (!context) throw new Error('TabPanel must be used within TabsWithNavigation');
   const { activeTab } = context;
   return activeTab === index ? <Box>{children}</Box> : null;
}