import * as React from "react";
import {useCallback} from "react";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Grow from "@mui/material/Grow";
import Popper from "@mui/material/Popper";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import {Box, styled} from "@mui/material";

const PopperComponent = styled(Popper)(({theme}) => ({
   zIndex: theme.zIndex.mobileStepper,
   "& ul": {
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 4,
      background: theme.palette.background.paper,
      width: 240,
      top: -8,
   },
}));

interface SubMenuProps {
   option: {
      pageName: string;
      action: string | undefined;
      url: string | undefined;
      options: { pageName: string; url: string; action: string }[];
   };
   subMenuState: {
      open: {
         mainMenu: boolean;
         subMenu: string;
      };
      setOpen: React.Dispatch<
         React.SetStateAction<{ mainMenu: boolean; subMenu: string }>
      >;
   };
   handleMenuClose: (
      event: Event | React.SyntheticEvent,
      option?: {
         url: string;
         action: string;
      }
   ) => void;
}

export default function SubMenu(
   {
      option,
      handleMenuClose,
      subMenuState,
   }: SubMenuProps) {
   const {pageName, options} = option;
   const {open, setOpen} = subMenuState;
   const anchorRef = React.useRef<HTMLLIElement>(null);

   const handleClose = useCallback((
      event: Event | React.SyntheticEvent,
      opt?: { url: string; action: string }
   ) => {
      if (
         anchorRef.current &&
         anchorRef.current.contains(event.target as HTMLElement)
      ) {
         return;
      }
      setOpen((prev) => ({...prev, subMenu: ""}));
      handleMenuClose(event, opt);
   }, [handleMenuClose])

   const handleListKeyDown = useCallback((event: React.KeyboardEvent) => {
      if (event.key === "Tab") {
         event.preventDefault();
         setOpen((prev) => ({...prev, subMenu: ""}));
      } else if (event.key === "Escape") {
         setOpen((prev) => ({...prev, subMenu: ""}));
      }
   }, []);

   //* return focus to the button when we transitioned from !open -> open
   const prevOpen = React.useRef(open.subMenu);

   React.useEffect(() => {
      if (prevOpen.current === "" && open.subMenu !== "") {
         anchorRef.current?.focus();
      }

      prevOpen.current = open.subMenu;
   }, [open.subMenu]);

   return (
      <>
         <MenuItem
            ref={anchorRef}
            selected={open.subMenu === pageName}
            onMouseEnter={() => setOpen((prev) => ({...prev, subMenu: pageName}))}
         >
            <ListItemText>{pageName}</ListItemText>
            <ListItemIcon sx={{justifyContent: "flex-end"}}>
               <ArrowForwardIosIcon sx={{fontSize: 13}}/>
            </ListItemIcon>
         </MenuItem>

         <PopperComponent
            open={open.subMenu === pageName}
            anchorEl={anchorRef.current}
            role={undefined}
            placement="right-start"
            transition
            disablePortal
         >
            {({TransitionProps}) => (
               <Grow {...TransitionProps} style={{transformOrigin: "left top"}}>
                  <Box>
                     <ClickAwayListener onClickAway={handleClose}>
                        <MenuList
                           autoFocusItem={open.subMenu === pageName}
                           onKeyDown={handleListKeyDown}
                        >
                           {options.map((opt) => (
                              <MenuItem
                                 onClick={(event) => handleClose(event, opt)}
                                 key={opt.pageName}
                              >
                                 {opt.pageName}
                              </MenuItem>
                           ))}
                        </MenuList>
                     </ClickAwayListener>
                  </Box>
               </Grow>
            )}
         </PopperComponent>
      </>
   );
}
