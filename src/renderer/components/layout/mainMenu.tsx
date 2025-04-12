import * as React from 'react';
import {useCallback} from 'react';
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import {Box, styled} from '@mui/material';
import {useLocation, useNavigate} from 'react-router-dom';
import SubMenu from '@components/layout/subMenu';
import {grey} from "@mui/material/colors";

const StyledButton = styled(Button)(({theme}) => ({
   fontSize: theme.spacing(2.25),
   height: theme.spacing(5.375),
   textTransform: 'inherit',
   color: theme.palette.mode === 'dark' ? grey[50] : grey[900],
}));

const PopperComponent = styled(Popper)(({theme}) => ({
   zIndex: theme.zIndex.mobileStepper,
   '& ul': {
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 8,
      background: theme.palette.background.paper,
      width: 250,
   },
}));

interface MegaMenuProps {
   pageName: string;
   disabled: boolean;
   // eslint-disable-next-line @typescript-eslint/no-explicit-any
   options: any[];
}

export default function MainMenu(props: MegaMenuProps) {
   const {disabled, pageName, options} = props;
   const [open, setOpen] = React.useState({
      mainMenu: false,
      subMenu: '',
   });
   const anchorRef = React.useRef<HTMLButtonElement>(null);
   const navigate = useNavigate();
   const location = useLocation();
   // const { handleModal } = useDisplay();
   const path = location.pathname;
   const [activeURL, setActiveURL] = React.useState(path.split('/')[1]);
   React.useEffect(() => setActiveURL(path.split('/')[1]), [path]);

   const handleToggle = useCallback(() => {
      setOpen((prev) => ({...prev, mainMenu: !prev.mainMenu}));
   }, []);

   const handleClose = useCallback((
      event: Event | React.SyntheticEvent,
      option?: { url: string; action: string }
   ) => {
      if (
         anchorRef.current &&
         anchorRef.current.contains(event.target as HTMLElement)
      ) {
         return;
      }
      if (option) {
         if (option.url) {
            navigate(option.url);
         } else {
            // handleModal({ show: option.action });
         }
      }
      setOpen((prev) => ({...prev, mainMenu: false}));
   }, []);

   const handleListKeyDown = useCallback((event: React.KeyboardEvent) => {
      if (event.key === 'Tab') {
         event.preventDefault();
         setOpen((prev) => ({...prev, mainMenu: false}));
      } else if (event.key === 'Escape') {
         setOpen((prev) => ({...prev, mainMenu: false}));
      }
   }, []);

   const handleMouseLeave = useCallback((event: React.MouseEvent) => {
      if (
         anchorRef.current &&
         anchorRef.current.contains(event.target as HTMLElement)
      ) {
         return;
      }
      setOpen((prev) => ({...prev, subMenu: ''}));
      setTimeout(() => setOpen((prev) => ({...prev, mainMenu: false})), 50);
   }, [])

   // return focus to the button when we transitioned from !open -> open
   const prevOpen = React.useRef(open.mainMenu);
   React.useEffect(() => {
      if (prevOpen.current && !open.mainMenu) {
         anchorRef.current?.focus();
      }

      prevOpen.current = open.mainMenu;
   }, [open.mainMenu]);

   return (
      <>
         <StyledButton
            ref={anchorRef}
            variant="text"
            onClick={handleToggle}
            onKeyDown={(e) => e.code === 'ArrowDown' && handleToggle()}
            disabled={disabled}
            sx={{
               ml: 0.25,
               ...(pageName
                  .toLowerCase()
                  .startsWith(activeURL === '' ? '#' : activeURL) || open.mainMenu
                  ? {
                     backgroundColor:
                        (open.mainMenu && 'rgba(225, 225, 225, 0.08)') ||
                        'rgb(144 202 249 / 8%)',
                  }
                  : ''),
            }}
         >
            {pageName}
         </StyledButton>

         <PopperComponent
            open={open.mainMenu}
            anchorEl={anchorRef.current}
            role={undefined}
            placement="bottom"
            transition
            disablePortal
         >
            {({TransitionProps}) => (
               <Grow
                  {...TransitionProps}
                  style={{transformOrigin: 'center top'}}
               >
                  <Box>
                     <ClickAwayListener onClickAway={(event) => handleClose(event)}>
                        <MenuList
                           autoFocusItem={open.mainMenu}
                           onKeyDown={handleListKeyDown}
                           onMouseEnter={() =>
                              setOpen((prev) => ({...prev, mainMenu: true}))
                           }
                           onMouseLeave={handleMouseLeave}
                        >
                           {options.map((opt, index) => {
                              const key: React.Key = `sub-nav-${index}`;

                              return Array.isArray(opt.options) ? (
                                 <SubMenu
                                    key={key}
                                    option={opt}
                                    subMenuState={{open, setOpen}}
                                    handleMenuClose={handleClose}
                                 />
                              ) : (
                                 <MenuItem
                                    key={key}
                                    onClick={(event) => handleClose(event, opt)}
                                    {...(!(open.subMenu === '') && {
                                       onMouseEnter: () =>
                                          setOpen((prev) => ({...prev, subMenu: ''})),
                                    })}
                                 >
                                    {opt.pageName}
                                 </MenuItem>
                              );
                           })}
                        </MenuList>
                     </ClickAwayListener>
                  </Box>
               </Grow>
            )}
         </PopperComponent>
      </>
   );
}
