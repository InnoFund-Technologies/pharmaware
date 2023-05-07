import React from 'react';
import {
    Link as RouterLink,
    LinkProps as RouterLinkProps,
} from 'react-router-dom';
import {LinkProps} from '@mui/material/Link';
import {
    CssBaseline,
    createTheme,
    ThemeProvider,
    PaletteMode,
    useMediaQuery,
} from '@mui/material';
import RadioCanada from "../assets/fonts/Radio_Canada/static/RadioCanada-Regular.ttf"

const LinkBehavior = React.forwardRef<
    HTMLAnchorElement,
    Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }
>((props, ref) => {
    const {href, ...other} = props;
    // Map href (MUI) -> to (react-router)
    return <RouterLink ref={ref} to={href} {...other} />;
});

const palette = (mode: PaletteMode) =>
    mode === 'dark'
        ? {
            neutral: {
                main: '#64748B',
                contrastText: '#fff',
            },
            background: {
                tile: '#3b3b3b',
            },
            primary: {main: '#64748B'},
            secondary: {main: '#8fbdb9'},
            divider: 'rgba(255, 255, 255, 0.12)',
            contrastThreshold: 3,
            tonalOffset: 0.2,
            text: {
                primary: '#fff',
                secondary: 'rgba(255, 255, 255, 0.7)',
                disabled: 'rgba(255, 255, 255, 0.5)',
                hint: 'rgba(255, 255, 255, 0.5)',
                icon: 'rgba(255, 255, 255, 0.5)',
            },
            action: {
                active: '#fff',
                hover: 'rgba(255, 255, 255, 0.08)',
                hoverOpacity: 0.08,
                selected: 'rgba(255, 255, 255, 0.16)',
                selectedOpacity: 0.16,
                disabled: 'rgba(255, 255, 255, 0.3)',
                disabledBackground: 'rgba(255, 255, 255, 0.12)',
                disabledOpacity: 0.38,
                focus: 'rgba(255, 255, 255, 0.12)',
                focusOpacity: 0.12,
                activatedOpacity: 0.24,
            },
        }
        : {
            text: {
                primary: 'rgba(0, 0, 0, 0.87)',
                secondary: 'rgba(0, 0, 0, 0.54)',
                disabled: 'rgba(0, 0, 0, 0.38)',
                hint: 'rgba(0, 0, 0, 0.38)',
                divider: 'rgba(0, 0, 0, 0.12)',
            },
            background: {paper: '#fff', default: '#fafafa', tile: '#f5f5f5'},
            action: {
                active: 'rgba(0, 0, 0, 0.54)',
                hover: 'rgba(0, 0, 0, 0.04)',
                hoverOpacity: 0.04,
                selected: 'rgba(0, 0, 0, 0.08)',
                selectedOpacity: 0.08,
                disabled: 'rgba(0, 0, 0, 0.26)',
                disabledBackground: 'rgba(0, 0, 0, 0.12)',
                disabledOpacity: 0.38,
                focus: 'rgba(0, 0, 0, 0.12)',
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
    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

    // Update the theme only if the mode changes
    const theme = React.useMemo(
        () =>
            createTheme({
                ...getDesignTokens({mode: prefersDarkMode ? 'dark' : 'light'}),
                typography: {
                    fontFamily: [
                        'Radio Canada',
                        'sans-serif'
                    ].join()
                },
                components: {
                    MuiCssBaseline: {
                        styleOverrides: `
                            @font-face {
                              font-family: 'Radio Canada';
                              font-style: normal;
                              font-display: swap;
                              font-weight: 400;
                              src: local('Radio Canada'), local('Radio Canada-Regular'), url(${RadioCanada}) format('woff2');
                              unicodeRange: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF;
                            }
                          `,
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
                },
            }),
        [prefersDarkMode]
    );

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            {children}
        </ThemeProvider>
    );
};

export default Theme;
