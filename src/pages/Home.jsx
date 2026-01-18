import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { blogs } from "../data/blog";
import {
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    Box,
    Container,
    Chip,
    Avatar,
    CardActions
} from "@mui/material";
import SortIcon from "@mui/icons-material/Sort";
import PersonIcon from "@mui/icons-material/Person";

const Home = () => {
    const [searchParams] = useSearchParams();
    const sort = searchParams.get("sort");

    const sortedBlogs = [...blogs].sort((a, b) => {
        if (sort === "desc") return b.title.localeCompare(a.title);
        return a.title.localeCompare(b.title);
    });

    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Box sx={{ textAlign: "center", mb: 6 }}>
                <Typography variant="h3" fontWeight={800} gutterBottom>
                    📚 Blog Posts
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
                    Discover insightful articles from our authors.
                </Typography>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    mb: 5
                }}
            >
                <Button
                    component={Link}
                    to="/?sort=asc"
                    variant={sort === "asc" || !sort ? "contained" : "outlined"}
                    startIcon={<SortIcon />}
                    sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
                >
                    A → Z
                </Button>
                <Button
                    component={Link}
                    to="/?sort=desc"
                    variant={sort === "desc" ? "contained" : "outlined"}
                    startIcon={<SortIcon sx={{ transform: "rotate(180deg)" }} />}
                    sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
                >
                    Z → A
                </Button>
            </Box>

            <Grid container spacing={4}>
                {sortedBlogs.map((blog) => (
                    <Grid item xs={12} sm={6} md={4} key={blog.id}>
                        <Card
                            sx={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                borderRadius: 3,
                                boxShadow: "0 6px 20px rgba(0,0,0,0.07)",
                                transition: "all 0.3s",
                                "&:hover": {
                                    boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
                                    transform: "translateY(-8px)"
                                }
                            }}
                        >
                            <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                <Typography
                                    variant="h6"
                                    fontWeight={700}
                                    gutterBottom
                                    sx={{
                                        minHeight: '64px',
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}
                                >
                                    {blog.title}
                                </Typography>

                                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                                    <Avatar sx={{
                                        width: 32,
                                        height: 32,
                                        mr: 1.5,
                                        bgcolor: "primary.main"
                                    }}>
                                        <PersonIcon fontSize="small" />
                                    </Avatar>
                                    <Chip
                                        label={`Author #${blog.authorId}`}
                                        size="small"
                                        variant="outlined"
                                        sx={{ fontWeight: 500 }}
                                    />
                                </Box>
                            </CardContent>

                            <CardActions sx={{
                                p: 2,
                                pt: 0,
                                borderTop: '1px solid #eee',
                                background: '#fafafa',
                                borderRadius: '0 0 12px 12px'
                            }}>
                                <Box sx={{
                                    display: "flex",
                                    gap: 2,
                                    width: '100%',
                                    justifyContent: 'space-between'
                                }}>
                                    <Button
                                        variant="contained"
                                        component={Link}
                                        to={`/blog/${blog.id}`}
                                        sx={{
                                            flex: 3,
                                            borderRadius: 2,
                                            textTransform: "none",
                                            fontWeight: 600
                                        }}
                                    >
                                        Read Blog
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        component={Link}
                                        to={`/author/${blog.authorId}`}
                                        sx={{
                                            flex: 3,
                                            borderRadius: 2,
                                            textTransform: "none",
                                            fontWeight: 600
                                        }}
                                    >
                                        View Author
                                    </Button>
                                </Box>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default Home;