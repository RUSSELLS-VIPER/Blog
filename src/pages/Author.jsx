import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "../data/blog";
import {
    Typography,
    Container,
    Card,
    CardContent,
    Button,
    Box,
    Grid,
    Avatar,
    Chip
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";

const Author = () => {
    const { authorId } = useParams();
    const authorBlogs = blogs.filter(
        b => b.authorId === Number(authorId)
    );

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Box sx={{ textAlign: "center", mb: 5 }}>
                <Avatar
                    sx={{
                        width: 80,
                        height: 80,
                        bgcolor: "primary.main",
                        mx: "auto",
                        mb: 2
                    }}
                >
                    <PersonIcon fontSize="large" />
                </Avatar>
                <Typography variant="h4" gutterBottom fontWeight={700}>
                    Author #{authorId}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                    {authorBlogs.length} {authorBlogs.length === 1 ? "Post" : "Posts"}
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {authorBlogs.map(blog => (
                    <Grid item xs={12} md={6} key={blog.id}>
                        <Card
                            sx={{
                                borderRadius: 3,
                                boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                                transition: "transform 0.3s",
                                "&:hover": {
                                    transform: "translateY(-8px)"
                                }
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h6" gutterBottom fontWeight={600}>
                                    {blog.title}
                                </Typography>
                                <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Chip
                                        label={`Blog #${blog.id}`}
                                        color="secondary"
                                        size="small"
                                        variant="outlined"
                                    />
                                    <Button
                                        variant="contained"
                                        component={Link}
                                        to={`/blog/${blog.id}`}
                                        sx={{
                                            borderRadius: 2,
                                            textTransform: "none",
                                            fontWeight: 600
                                        }}
                                    >
                                        Read Now
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ textAlign: "center", mt: 6 }}>
                <Button
                    component={Link}
                    to="/"
                    variant="outlined"
                    sx={{
                        px: 4,
                        py: 1.2,
                        borderRadius: 2,
                        fontWeight: 600,
                        textTransform: "none"
                    }}
                >
                    ← Back to Home
                </Button>
            </Box>
        </Container>
    );
};

export default Author;