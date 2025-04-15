import * as React from "react";
import {Link as RouterLink, LinkProps as RouterLinkProps,} from "react-router-dom";
import {LinkProps} from "@mui/material/Link";
import {createTheme, CssBaseline, GlobalStyles, PaletteMode, ThemeProvider, useMediaQuery,} from "@mui/material";
import ImageIcon from '@mui/icons-material/Image';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import InterTTF from '@src/assets/fonts/Inter-VariableFont_opsz,wght.ttf';

const LinkBehavior = React.forwardRef<
   HTMLAnchorElement,
   Omit<RouterLinkProps, "to"> & { href: RouterLinkProps["to"] }
>((props, ref) => {
   const {href, ...other} = props;
   // Map href (MUI) -> to (react-router)
   return <RouterLink ref={ref} to={href} {...other} />;
});

const palette = (mode: PaletteMode) =>
   mode === "dark"
      ? {
         neutral: {
            main: "#64748B",
            contrastText: "#fff",
         },
         background: {
            tile: "#333333",
            default: "#191919"
         },
         primary: {main: "#64748B"},
         secondary: {main: "#8fbdb9"},
         divider: "rgba(255, 255, 255, 0.12)",
         contrastThreshold: 3,
         tonalOffset: 0.2,
         text: {
            primary: "#fff",
            secondary: "rgba(255, 255, 255, 0.7)",
            disabled: "rgba(255, 255, 255, 0.5)",
            hint: "rgba(255, 255, 255, 0.5)",
            icon: "rgba(255, 255, 255, 0.5)",
         },
         action: {
            active: "#fff",
            hover: "rgba(255, 255, 255, 0.08)",
            hoverOpacity: 0.08,
            selected: "rgba(255, 255, 255, 0.16)",
            selectedOpacity: 0.16,
            disabled: "rgba(255, 255, 255, 0.3)",
            disabledBackground: "rgba(255, 255, 255, 0.12)",
            disabledOpacity: 0.38,
            focus: "rgba(255, 255, 255, 0.12)",
            focusOpacity: 0.12,
            activatedOpacity: 0.24,
         },
      }
      : {
         text: {
            primary: "rgba(0, 0, 0, 0.87)",
            secondary: "rgba(0, 0, 0, 0.54)",
            disabled: "rgba(0, 0, 0, 0.38)",
            hint: "rgba(0, 0, 0, 0.38)",
            divider: "rgba(0, 0, 0, 0.12)",
         },
         background: {paper: "#fff", default: "#fafafa", tile: "#f5f5f5"},
         action: {
            active: "rgba(0, 0, 0, 0.54)",
            hover: "rgba(0, 0, 0, 0.04)",
            hoverOpacity: 0.04,
            selected: "rgba(0, 0, 0, 0.08)",
            selectedOpacity: 0.08,
            disabled: "rgba(0, 0, 0, 0.26)",
            disabledBackground: "rgba(0, 0, 0, 0.12)",
            disabledOpacity: 0.38,
            focus: "rgba(0, 0, 0, 0.12)",
            focusOpacity: 0.12,
            activatedOpacity: 0.12,
         },
      };

interface DesignTokensParams {
   mode: PaletteMode;
}

const getDesignTokens = (config: DesignTokensParams) => {
   const {mode} = config;
   return {
      palette: {
         mode,
         ...palette(mode),
      },
   };
};

const Theme = ({children}: { children: React.ReactNode }) => {
   const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
   const tokens = getDesignTokens({mode: prefersDarkMode ? "dark" : "light"})

   // Update the theme only if the mode changes
   const theme = React.useMemo(
      () =>
         createTheme({
            ...tokens,
            typography: {
               fontFamily: "Inter",
            },
            components: {
               MuiCssBaseline: {
                  styleOverrides: `
                      @font-face {
                        font-family: 'Inter';
                        font-style: normal;
                        font-display: swap;
                        font-weight: 100 900;
                        font-optical-sizing: auto; 
                        src: url(${InterTTF}) format('truetype');
                      }
                    `,
               },
               MuiTextField: {
                  defaultProps: {
                     margin: "dense",
                     fullWidth: true,
                  }
               },
               MuiLink: {
                  defaultProps: {
                     component: LinkBehavior,
                  } as LinkProps,
               },
               MuiButtonBase: {
                  defaultProps: {
                     LinkComponent: LinkBehavior,
                  },
               },
               MuiButton: {
                  styleOverrides: {
                     root: {
                        borderRadius: 8,
                        textTransform: "inherit",
                     },
                  },
               },
               MuiTab: {
                  styleOverrides: {
                     root: {
                        textTransform: "inherit",
                     },
                  },
               },
               MuiChip: {
                  styleOverrides: {
                     root: {
                        borderRadius: 8
                     }
                  }
               },
               MuiMenuItem: {
                  styleOverrides: {
                     root: {
                        padding: '8px 16px',
                     }
                  }
               },
               MuiAutocomplete: {
                  defaultProps: {
                     autoHighlight: true,
                     autoSelect: true,
                     slotProps: {
                        paper: {
                           elevation: 4,
                        },
                     },
                  },
                  styleOverrides: {
                     root: {
                        borderRadius: 8,
                     },
                     listbox: {
                        maxHeight: 320,
                     }
                  },
               },
               MuiOutlinedInput: {
                  styleOverrides: {
                     root: {
                        borderRadius: 8,
                     },
                  },
               },
               MuiContainer: {
                  styleOverrides: {
                     root: {
                        overflowY: "scroll",
                        position: "fixed",
                        overflowX: "hidden",
                        top: 84,
                        bottom: 28,
                        backgroundColor: "transparent",
                        padding: "16px",
                        right: 0,
                        left: 0,
                     },
                  },
                  defaultProps: {
                     disableGutters: true,
                     maxWidth: false,
                     component: 'main'
                  },
               },
               MuiPaper: {
                  styleOverrides: {
                     root: {
                        borderRadius: 8,
                        border: `1px solid ${tokens.palette.divider}`,
                     }
                  }
               },
               MuiTooltip: {
                  styleOverrides: {
                     tooltip: {
                        maxWidth: 220,
                        fontSize: 14,
                        color: "rgba(0, 0, 0, 0.9)",
                        backgroundColor: "#ffffffab",
                     },
                  },
               },
            },
         }),
      [prefersDarkMode]
   );

   return (
      <ThemeProvider theme={theme}>
         <GlobalStyles
            styles={{
               /* Scrollbar styles */
               "::-webkit-scrollbar": {
                  width: "0.6em",
                  height: "0.7rem",
               },
               "::-webkit-scrollbar-thumb:hover": {
                  background: "#f7f7f7",
               },
               "::-webkit-scrollbar-track": {
                  background: "#2c2c2c",
               },
               "::-webkit-scrollbar-thumb": {
                  background: "#9f9f9f",
                  borderRadius: 8,
               },

               /* Hide number input spinner */
               'input[type="number"]::-webkit-inner-spin-button, input[type="number"]::-webkit-outer-spin-button': {
                  WebkitAppearance: "none",
                  margin: 0,
               },
               'input[type="number"]': {
                  MozAppearance: "textfield",
               },
            }}
         />
         <CssBaseline/>
         {children}
      </ThemeProvider>
   );
};

export default Theme;
