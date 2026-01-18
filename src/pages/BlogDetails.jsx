import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blog";
import {
    Typography,
    Container,
    Button,
    Paper,
    Box,
    Avatar,
    Chip
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";

const BlogDetails = () => {
    const { id } = useParams();
    const blog = blogs.find(b => b.id === Number(id));

    if (!blog) {
        return (
            <Container maxWidth="sm" sx={{ py: 10, textAlign: "center" }}>
                <Typography variant="h5" color="error" gutterBottom>
                    Blog Not Found
                </Typography>
                <Button
                    component={Link}
                    to="/"
                    startIcon={<ArrowBackIcon />}
                    sx={{ mt: 2 }}
                >
                    Return Home
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, md: 6 },
                    borderRadius: 4,
                    border: "1px solid #e0e0e0",
                    bgcolor: "#fafafa"
                }}
            >
                <Box sx={{ mb: 4 }}>
                    <Chip
                        label={`Author #${blog.authorId}`}
                        icon={<PersonIcon />}
                        sx={{ mb: 2 }}
                        color="primary"
                        variant="outlined"
                    />
                    <Typography
                        variant="h3"
                        gutterBottom
                        fontWeight={800}
                        sx={{ fontSize: { xs: "2rem", md: "2.75rem" } }}
                    >
                        {blog.title}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Blog ID: {blog.id}
                    </Typography>
                </Box>

                <Paper
                    variant="outlined"
                    sx={{
                        p: 4,
                        borderRadius: 3,
                        bgcolor: "white",
                        mb: 4,
                        whiteSpace: "pre-line",
                        lineHeight: 1.8
                    }}
                >
                    <Typography variant="body1">
                        {blog.content}
                    </Typography>
                </Paper>

                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Button
                        variant="contained"
                        component={Link}
                        to={`/author/${blog.authorId}`}
                        startIcon={<PersonIcon />}
                        sx={{
                            borderRadius: 2,
                            px: 4,
                            py: 1.2,
                            fontWeight: 600,
                            textTransform: "none"
                        }}
                    >
                        View Author's Posts
                    </Button>
                    <Button
                        component={Link}
                        to="/"
                        variant="outlined"
                        startIcon={<ArrowBackIcon />}
                        sx={{
                            borderRadius: 2,
                            px: 4,
                            py: 1.2,
                            fontWeight: 600,
                            textTransform: "none"
                        }}
                    >
                        Back to Home
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default BlogDetails;