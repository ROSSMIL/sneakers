import React from "react";
import { Card, CardMedia, Typography, Box, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CheckIcon from "@mui/icons-material/Check";

const ProductCard = ({ item, onAdd, isAdded }) => {
  return (
    <Card
      sx={{
        maxWidth: 220,
        borderRadius: "40px",
        p: 3,
        border: "1px solid #f3f3f3",
        boxShadow: "none",
        transition: "0.2s",
        "&:hover": {
          boxShadow: "0px 20px 35px rgba(0, 0, 0, 0.06)",
          transform: "translateY(-5px)",
        },
      }}
    >
      <CardMedia
        component="img"
        height="130"
        image={item.image}
        alt={item.name}
        sx={{ objectFit: "contain", mb: 2 }}
      />
      <Typography
        variant="body2"
        sx={{ fontSize: "14px", fontWeight: 400, mb: 2, minHeight: "40px" }}
      >
        {item.name}
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            sx={{
              fontSize: "11px",
              color: "#bdbdbd",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            Цена:
          </Typography>
          <Typography sx={{ fontWeight: 700, fontSize: "14px" }}>
            {item.price} €
          </Typography>
        </Box>

        <IconButton
          onClick={() => onAdd(item)}
          sx={{
            width: 32,
            height: 32,
            borderRadius: "10px",
            border: isAdded ? "none" : "1px solid #f2f2f2",
            bgcolor: isAdded ? "#000000" : "#ffffff",
            color: isAdded ? "#ffffff" : "#d3d3d3",
            transition: "all 0.2s ease",
            "&:hover": {
              bgcolor: isAdded ? "#333333" : "#f8f8f8",
              borderColor: "#e8e8e8",
            },
          }}
        >
          {isAdded ? (
            <CheckIcon sx={{ fontSize: 18 }} />
          ) : (
            <AddIcon sx={{ fontSize: 18 }} />
          )}
        </IconButton>
      </Box>
    </Card>
  );
};

export default ProductCard;
