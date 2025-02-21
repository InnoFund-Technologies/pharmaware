import {Box, Button, Typography} from "@mui/material";
import * as React from "react";
import {useNavigate} from "react-router-dom"

export default function NotFound() {
  const navigate = useNavigate()
  return (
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
      <Button variant="contained" onClick={() => navigate(-1)}>
        Go Back
      </Button>
    </Box>
  )
}