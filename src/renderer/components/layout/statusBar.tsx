import { Box, Typography, Chip, Stack, Divider } from "@mui/material";
import * as React from "react";
import dayjs from "dayjs"; // Import dayjs
import MedicationIcon from '@mui/icons-material/Medication';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';

export default function StatusBar() {
    const [currentDateTime, setCurrentDateTime] = React.useState(dayjs()); // Initialize with dayjs
    const [pendingPrescriptions, setPendingPrescriptions] = React.useState(5); // Example count
    const [lowStockItems, setLowStockItems] = React.useState(3); // Example count

    // Update the time every minute
    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDateTime(dayjs()); // Update with dayjs
        }, 60000); // Update every minute instead of every second for better performance

        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <Box
            sx={{
                position: "fixed",
                width: "100%",
                height: 28,
                bottom: 0,
                right: 0,
                px: 2,
                backgroundColor: "#1565c0", // Pharmacy blue color
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0px -1px 5px rgba(0, 0, 0, 0.1)",
            }}
        >
            {/* Left side - prescription and inventory status */}
            <Stack direction="row" spacing={3} alignItems="center">
                <Stack direction="row" spacing={0.5} alignItems="center">
                    <MedicationIcon sx={{ color: "white", fontSize: 16 }} />
                    <Typography variant="caption" sx={{ color: "white", fontWeight: 500 }}>
                        Pending Rx: {pendingPrescriptions}
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={0.5} alignItems="center">
                    <NotificationsIcon sx={{ color: "white", fontSize: 16 }} />
                    <Typography variant="caption" sx={{ color: "white", fontWeight: 500 }}>
                        Low Stock: {lowStockItems}
                    </Typography>
                </Stack>

                <Chip
                    icon={<LocalPharmacyIcon fontSize="small" />}
                    label="Pharmacy Open"
                    size="small"
                    color="success"
                    variant="outlined"
                    sx={{
                        height: 20,
                        '& .MuiChip-label': { px: 1, py: 0 },
                        backgroundColor: 'rgba(46, 125, 50, 0.1)',
                        borderColor: 'rgba(46, 125, 50, 0.5)',
                        color: 'white'
                    }}
                />
            </Stack>

            {/* Center - store name/branch */}
            <Typography variant="caption" sx={{ color: "white", fontWeight: 600 }}>
                Main Street Pharmacy | Branch #042
            </Typography>

            {/* Right side - date and time */}
            <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="caption" sx={{ color: "white", fontWeight: 500 }}>
                    {currentDateTime.format("dddd, MMMM D, YYYY")} {/* Use dayjs format */}
                </Typography>

                <Divider orientation="vertical" flexItem sx={{ backgroundColor: "rgba(255,255,255,0.3)", height: 16 }} />

                <Typography variant="caption" sx={{ color: "white", fontWeight: 500 }}>
                    {currentDateTime.format("h:mm A")} {/* Use dayjs format */}
                </Typography>
            </Stack>
        </Box>
    );
}