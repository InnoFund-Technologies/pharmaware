import * as React from "react";
import { useRoutes } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import slowImport from "@renderer/lib/slowImport";
import Login from "../auth/Login";
import RequireAuth from "../auth/RequireAuth";

const Main = React.lazy(() => import("@renderer/pages/mian"));

const Router = () =>
  useRoutes([
    {
      path: "/",
      element: (
        <RequireAuth>
          <Main />
        </RequireAuth>
      ),
    },
    { path: "/login", element: <Login /> },
    {
      path: "*",
      element: (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
          }}
        >
          <Box pb={2}>
            <Typography variant="h3">Page Not Found (-_-)!</Typography>
          </Box>
          <Button variant="contained" onClick={() => window.history.back()}>
            Go Back
          </Button>
        </Box>
      ),
    },
  ]);

export default Router;
