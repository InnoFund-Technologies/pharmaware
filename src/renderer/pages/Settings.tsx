import * as React from 'react';
import {styled, Theme, CSSObject} from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import SettingsIcon from '@mui/icons-material/Settings';
import FeedbackIcon from '@mui/icons-material/Feedback';
import DesktopMacIcon from '@mui/icons-material/DesktopMac';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import StoreIcon from '@mui/icons-material/Store';
import SecurityIcon from '@mui/icons-material/Security';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PrintIcon from '@mui/icons-material/Print';
import grey from '@mui/material/colors/grey';
import {Outlet} from 'react-router-dom';
import {RouterNavLink} from '../components/navigation/Links';
import StyledTooltip from '../common/StyledTooltip';
import {toCapitalize} from '../common/Methods';

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    top: 84,
    overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    top: 84,
    width: `calc(${theme.spacing(10)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(10)} + 1px)`,
    },
});

const DrawerHeader = styled('div')(({theme}) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({theme, open}) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    zIndex: 0,
    boxSizing: 'border-box',
    '& > ::-webkit-scrollbar': {
        backgroundColor: theme.palette.background.paper,
        float: 'right',
    },
    '& > ::-webkit-scrollbar-thumb': {
        backgroundColor: theme.palette.background.paper,
    },
    '&:hover ::-webkit-scrollbar-thumb': {
        backgroundColor: theme.palette.mode === 'light' ? grey[500] : '#555',
    },

    ...(open && {
        ...openedMixin(theme),
        '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && {
        ...closedMixin(theme),
        '& .MuiDrawer-paper': closedMixin(theme),
    }),
}));

interface Options {
    title: string;
    Icon: React.FC;
    to?: string;
    list?: { name: string; to: string }[];
}

const options: readonly Options[] = [
    {
        title: 'System Config',
        Icon: SettingsIcon,
        to: 'general',
    },
    {
        title: 'till setup',
        Icon: DesktopMacIcon,
        list: [{name: 'Tender Exch Rates', to: 'tender-exch-rates'}],
    },
    {
        title: 'drugs/service',
        Icon: VaccinesIcon,
        list: [
            {name: 'Add New Product', to: 'add-drug'},
            {name: 'Add New Service', to: 'add-service'},
        ],
    },
    {
        title: 'inventory',
        Icon: StoreIcon,
        list: [
            {name: 'Add Manufacturer', to: 'addmanufacturer'},
            {name: 'Product Defaults', to: 'pDefaults'},
            {name: 'Inventory Impects', to: 'invImpects'},
        ],
    },
    {
        title: 'security',
        Icon: SecurityIcon,
        to: 'unknown',
    },
    {
        title: 'preferences',
        Icon: ListAltIcon,
        to: 'preferences',
    },
    {
        title: 'printing',
        Icon: PrintIcon,
        to: 'printing',
    },
    {
        title: 'documentation',
        Icon: LibraryBooksIcon,
        to: 'documentation',
    },
    {
        title: 'release notes',
        Icon: NewReleasesIcon,
        to: 'newreleases',
    },
    {
        title: 'feedback',
        Icon: FeedbackIcon,
        to: 'feedback',
    },
];

export default function Settings() {
    const [open, setOpen] = React.useState(false);

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    return (
        <Box sx={{display: 'flex', height: '100%'}}>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose}>
                        <ChevronLeftIcon/>
                    </IconButton>
                </DrawerHeader>
                <Divider/>
                <List>
                    {options.map(({title, Icon, to}) => (
                        <ListItem
                            key={title}
                            disablePadding
                            sx={{display: 'block'}}
                            onClick={handleDrawerOpen}
                        >
                            <StyledTooltip
                                placement="right"
                                title={open ? '' : toCapitalize(title)}
                            >
                                <ListItemButton
                                    // href={`/admin/settings/${to}`}
                                    // component={RouterNavLink}
                                    sx={{
                                        minHeight: 48,
                                        justifyContent: 'center',
                                        px: 2.5,
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 0,
                                            mx: open ? 3 : 'auto',
                                            alignItems: 'baseline',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <Icon/>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={title}
                                        sx={{opacity: open ? 1 : 0, textTransform: 'capitalize'}}
                                    />
                                </ListItemButton>
                            </StyledTooltip>
                        </ListItem>
                    ))}
                </List>
            </Drawer>
            <Box
                sx={{
                    flexGrow: 1,
                    py: 4,
                    px: 8,
                    overflow: 'auto',
                    height: 'calc(100% - 84px)',
                }}
            >
                <Outlet/>
            </Box>
        </Box>
    );
}

// import * as React from 'react';
// import { styled, Theme } from '@mui/material/styles';
// import Box from '@mui/material/Box';
// import MuiDrawer from '@mui/material/Drawer';
// import List from '@mui/material/List';
// import CssBaseline from '@mui/material/CssBaseline';
// import Divider from '@mui/material/Divider';
// import IconButton from '@mui/material/IconButton';
// import ListItem from '@mui/material/ListItem';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import ListItemText from '@mui/material/ListItemText';
// import { Collapse } from '@mui/material';
// import {
//   DesktopMac,
//   ExpandLess,
//   ExpandMore,
//   LibraryBooks,
//   ListAlt,
//   NewReleases,
//   Print,
//   Security,
//   Store,
//   Vaccines,
// } from '@mui/icons-material';

// import { Outlet } from 'react-router-dom';
// import { grey } from '@mui/material/colors';
// import { toCapitalize } from '../common/Methods';
// import { RouterNavLink } from '../components/navigation/Links';
// import StyledTooltip from '../common/StyledTooltip';

// const drawerWidth = 240;

// const openedMixin = (theme: Theme) => ({
//   width: drawerWidth,
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.enteringScreen,
//   }),
//   height: `calc(100% - 85px)`,
//   top: 85,
//   overflowX: 'hidden',
// });

// const closedMixin = (theme: Theme) => ({
//   transition: theme.transitions.create('width', {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen,
//   }),
//   overflowX: 'hidden',
//   width: theme.spacing(5),
//   height: `calc(100% - 85px)`,
//   top: 85,
//   [theme.breakpoints.up('sm')]: {
//     width: `calc(${theme.spacing(9)} + 1px)`,
//   },
// });

// const DrawerHeader = styled('div')(({ theme }) => ({
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'flex-end',
//   padding: theme.spacing(0, 1),
//   // necessary for content to be below app bar
//   ...theme.mixins.toolbar,
// }));

// const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
//   ({ theme, open }) => ({
//     width: drawerWidth,
//     flexShrink: 0,
//     whiteSpace: 'nowrap',
//     boxSizing: 'border-box',
//     ...(open && {
//       ...openedMixin(theme),
//       '& .MuiDrawer-paper': openedMixin(theme),
//     }),
//     ...(!open && {
//       ...closedMixin(theme),
//       '& .MuiDrawer-paper': closedMixin(theme),
//     }),
//   }),
// );

// const Drawer = styled(MuiDrawer, {
//   shouldForwardProp: (prop) => prop !== 'open',
// })(({ theme, open }) => ({
//   width: drawerWidth,
//   zIndex: 0,
//   flexShrink: 0,
//   whiteSpace: 'nowrap',
//   boxSizing: 'border-box',
//   ...(open && {
//     ...openedMixin(theme),
//     '& .MuiDrawer-paper': openedMixin(theme),
//   }),
//   ...(!open && {
//     ...closedMixin(theme),
//     '& .MuiDrawer-paper': closedMixin(theme),
//   }),
// }));

// const Settings = () => {
//   const [open, setOpen] = React.useState(false);
//   const [expanded, setExpanded] = React.useState(() => open);
//   const contentRef = React.useRef();
//   const handleDrawerOpen = () => setOpen((prev) => !prev);
//   const handleClickOutside = (event) => {
//     if (!contentRef.current || contentRef.current.contains(event.target))
//       setOpen(false);
//   };

//   React.useEffect(() => {
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   React.useEffect(() => setExpanded(false && open), [open]);

//   const listCollapsible = ({ title, Icon, to, list }, i) => {
//     const handleCollapse = () => {
//       setExpanded((prev) => (title === prev ? false : title));
//       return open === false && setOpen(true);
//     };

//     return (
//       <Box key={i}>
//         {to ? (
//             <ListItem button sx={{ p: 0 }}>
//               <RouterNavLink
//                 to={to}
//                 style={{
//                   padding: '8px 16px',
//                   display: 'flex',
//                   width: '100%',
//                   alignIitems: 'center',
//                 }}
//               >
//                 <ListItemIcon>
//                   <Icon />
//                 </ListItemIcon>
//                 <ListItemText
//                   sx={{ textTransform: 'capitalize' }}
//                   primary={title}
//                 />
//               </RouterNavLink>
//             </ListItem>
//           </StyledTooltip>
//         ) : (
//           <StyledTooltip
//             placement="right"
//             title={open ? '' : toCapitalize(title)}
//           >
//             <ListItem button onClick={handleCollapse}>
//               <ListItemIcon>
//                 <Icon />
//               </ListItemIcon>
//               <ListItemText
//                 sx={{ textTransform: 'capitalize' }}
//                 primary={title}
//               />
//               {expanded === title ? <ExpandLess /> : <ExpandMore />}
//             </ListItem>
//           </StyledTooltip>
//         )}

//         {to ? undefined : (
//           <Collapse in={expanded === title} timeout="auto" unmountOnExit>
//             <List element="div" sx={{ px: 3 }}>
//               {list.map((li) => (
//                 <ListItem button sx={{ p: 0, borderRadius: 2 }} key={li.name}>
//                   <RouterNavLink
//                     to={li.to}
//                     style={{
//                       display: 'block',
//                       width: '100%',
//                       height: 35,
//                       paddingLeft: 16,
//                     }}
//                   >
//                     <ListItemText
//                       sx={{ fontSize: 15, textTransform: 'capitalize' }}
//                       primary={li.name}
//                     />
//                   </RouterNavLink>
//                 </ListItem>
//               ))}
//             </List>
//           </Collapse>
//         )}
//       </Box>
//     );
//   };

//   return (
//     <Box sx={{ display: 'flex', height: ' calc(100% - 84px)' }}>
//       <CssBaseline />
//       <Drawer variant="permanent" open={open}>
//         <DrawerHeader>
//           <IconButton onClick={handleDrawerOpen}>
//             {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
//           </IconButton>
//         </DrawerHeader>
//         <Divider />
//         <List>{options.map(( i) => listCollapsible( i))}</List>
//       </Drawer>
//       <Box
//         ref={contentRef}
//         sx={{ flexGrow: 1, p: 3, overflowY: 'scroll', overflowX: 'hidden' }}
//       >
//         <Outlet />
//       </Box>
//     </Box>
//   );
// };

// export default Settings;
