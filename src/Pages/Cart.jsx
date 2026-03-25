import React, { useContext } from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import productsContext from "../context";

const Cart = () => {
  const { cartData, deleteFromCart } = useContext(productsContext);

  const totalPrice = cartData.reduce((sum, obj) => sum + Number(obj.price), 0);

  return (
    <Container maxWidth="lg" sx={{ py: 8, flex: 1 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 6 }}>
        Корзина
      </Typography>
      <Divider sx={{ mb: 6 }} />

      <Grid container spacing={10}>
        <Grid item xs={12} md={7}>
          <Stack spacing={3}>
            {cartData.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  p: 3,
                  bgcolor: "#f9f9f9",
                  borderRadius: "20px",
                  position: "relative",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: 100,
                    height: 80,
                    objectFit: "contain",
                    marginRight: 30,
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 500,
                      maxWidth: "200px",
                    }}
                  >
                    {item.name}
                  </Typography>
                </Box>

                <Box sx={{ textAlign: "right", mr: 4 }}>
                  <Typography
                    sx={{ fontSize: "12px", color: "#bdbdbd", fontWeight: 700 }}
                  >
                    ЦЕНА:
                  </Typography>
                  <Typography sx={{ fontWeight: 700 }}>
                    {item.price} €
                  </Typography>
                </Box>

                <IconButton
                  onClick={() => deleteFromCart(item.id)}
                  sx={{ border: "1px solid #eee", borderRadius: "10px" }}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              </Box>
            ))}
          </Stack>
        </Grid>

        <Grid item xs={12} md={5}>
          <Box sx={{ bgcolor: "#f9f9f9", p: 4, borderRadius: "20px" }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
              Итого
            </Typography>

            <Stack spacing={2} sx={{ mb: 4 }}>
              {cartData.map((item) => (
                <Typography
                  key={item.id}
                  sx={{ fontSize: "14px", color: "#555" }}
                >
                  {item.name}
                </Typography>
              ))}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Typography
              sx={{ fontSize: "12px", color: "#bdbdbd", fontWeight: 700 }}
            >
              ЦЕНА:
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {totalPrice} €
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;
