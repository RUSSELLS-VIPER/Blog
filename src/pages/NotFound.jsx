import React from "react";
import { Link } from "react-router-dom";
import { Box, Typography, Button, Container } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const NotFound = () => {
    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    py: 10
                }}
            >
                <Box
                    sx={{
                        width: 120,
                        height: 120,
                        borderRadius: "50%",
                        bgcolor: "error.light",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 4
                    }}
                >
                    <ErrorOutlineIcon sx={{ fontSize: 60, color: "white" }} />
                </Box>

                <Typography variant="h1" fontWeight={900} color="error" gutterBottom>
                    404
                </Typography>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                    Page Not Found
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mb: 5 }}>
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </Typography>

                <Button
                    variant="contained"
                    component={Link}
                    to="/"
                    startIcon={<HomeIcon />}
                    sx={{
                        borderRadius: 3,
                        px: 5,
                        py: 1.5,
                        fontSize: "1rem",
                        fontWeight: 700,
                        textTransform: "none"
                    }}
                >
                    Go to Homepage
                </Button>
            </Box>
        </Container>
    );
};

export default NotFound;