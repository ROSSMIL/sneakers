import React from "react";
import { Box, CardMedia } from "@mui/material";
import bannerImg from "../../assets/banner.jpg";

const News = () => {
  return (
    <Box sx={{ my: 4, borderRadius: "20px", overflow: "hidden" }}>
      <CardMedia
        component="img"
        image={bannerImg}
        alt="Promo Banner -50%"
        sx={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />
    </Box>
  );
};

export default News;
