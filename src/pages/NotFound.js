import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Box
      sx={{
        height: "85vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
        padding: "20px",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: "8rem",
          fontWeight: 700,
          color: "#9e9e9e",
          marginBottom: "20px",
        }}
      >
        404
      </Typography>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 500,
          marginBottom: "10px",
        }}
      >
        Sorry, we couldn't find this page.
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "#757575",
          marginBottom: "30px",
        }}
      >
        But don’t worry, you can find plenty of other things on our homepage.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        component={Link}
        to="/"
        sx={{
          textTransform: "none",
          padding: "10px 20px",
          fontSize: "1rem",
        }}
      >
        Back to homepage
      </Button>
    </Box>
  );
};

export default NotFound;
