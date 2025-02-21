import * as React from "react";
import {Box, Button, ButtonGroup, IconButton, Stack, styled, Typography,} from "@mui/material";
import {ArrowBack, CloseSharp, MaximizeSharp} from "@mui/icons-material";
import {red} from "@mui/material/colors";
import {useLocation, useNavigate} from "react-router-dom";
import {useAppSelector} from "@lib/redux-hooks";

const CustomButton = styled(Button)(() => ({
    borderRadius: 0,
    color: "#fff",
    height: 34,
    cursor: "default",
    WebkitAppRegion: "no-drag",
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    "&:hover": {
        backgroundColor: "rgb(100 116 139 / 20%)",
    },
}));

export default function Frame({sysActStatus}: { sysActStatus: boolean }) {
    const navigate = useNavigate();
    const location = useLocation();
    const {user} = useAppSelector((state) => state.auth);
    const [isMaximized, setIsMaximized] = React.useState(false);

    React.useEffect(() => {
        const checkMaximized = async () => {
            const maximized = await window.electron.isMaximized();
            setIsMaximized(maximized);
        };

        checkMaximized().then()

        // Set up event listener for window state changes
        window.addEventListener("resize", checkMaximized);

        return () => {
            window.removeEventListener("resize", checkMaximized);
        };
    }, []);

    const validatePage = (): boolean => {
        if (sysActStatus && location.pathname.split("/")[1] === "login") {
            return !user;
        }
        return false;
    };

    // window.electron.once('maximized', (data: boolean) => {
    //     setWinMax(data);
    // });

    return (
      <Box sx={{height: 34}}>
          <Stack
            component="header"
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{
                overflow: "hidden",
                userSelect: "none",
                backgroundColor: "#2f2f2f",
                WebkitAppRegion: "drag",
                position: "fixed",
                top: 0,
                width: "100%",
                zIndex: ({zIndex}) => zIndex.tooltip,
            }}
          >
              <Stack direction="row" alignItems="center">
                  <IconButton
                    aria-label="prev page"
                    size="small"
                    sx={{
                        cursor: "default",
                        WebkitAppRegion: "no-drag",
                        color: "#fff",
                        lineHeight: 34,
                        margin: ({spacing}) => spacing(0, 1),
                    }}
                    onClick={() => navigate(-1)}
                    disabled={validatePage()}
                  >
                      <ArrowBack/>
                  </IconButton>
                  <Typography variant="subtitle2" sx={{pt: 0.17, color: "#fff"}}>
                      &nbsp;Pharmaware&nbsp;Dispense&nbsp;
                  </Typography>
              </Stack>
              <div>
                  <ButtonGroup
                    variant="text"
                    disableRipple
                    size="small"
                    aria-label="text primary button group"
                  >
                      <CustomButton
                        sx={{
                            padding: ({spacing}) => spacing(0, 2, 1.3),
                            border: "none !important",
                        }}
                        onClick={() => window.electron.minimize()}
                      >
                          <MaximizeSharp
                            style={{
                                fontSize: 15,
                                transform: "translateY(70%)",
                                top: "50%",
                            }}
                          />
                      </CustomButton>
                      <CustomButton
                        sx={{
                            padding: ({spacing}) => spacing(0, 2),
                            border: "none !important",
                        }}
                        onClick={() => {
                            window.electron.maximize();
                        }}
                      >
                          {!isMaximized ? (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              style={{width: 16}}
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <path
                                  d="M3 3m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/>
                            </svg>
                          ) : (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              style={{width: 16}}
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                <path d="M8 10a2 2 0 0 1 2 -2h9a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-9a2 2 0 0 1 -2 -2z"/>
                                <path d="M16 8v-3a2 2 0 0 0 -2 -2h-9a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h3"/>
                            </svg>
                          )}
                      </CustomButton>
                      <CustomButton
                        sx={{
                            padding: ({spacing}) => spacing(0, 1.6),
                            "&:hover": {
                                backgroundColor: red[800],
                            },
                        }}
                        onClick={() => window.electron.close()}
                      >
                          <CloseSharp fontSize="small"/>
                      </CustomButton>
                  </ButtonGroup>
              </div>
          </Stack>
      </Box>
    );
}
