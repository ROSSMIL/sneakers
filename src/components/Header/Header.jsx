import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Stack,
  Container,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useContext } from "react";
import productsContext from "../../context";

const Header = () => {
  const { cartData } = useContext(productsContext);

  return (
    <AppBar
      position="static"
      sx={{ bgcolor: "#212121", boxShadow: "none", py: 1 }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Typography
            component={Link}
            to="/"
            sx={{
              fontWeight: 700,
              fontSize: "16px",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Сникер - магазин
          </Typography>

          <Stack direction="row" spacing={4} alignItems="center">
            <Typography
              component={Link}
              to="/"
              sx={{
                color: "#fff",
                textDecoration: "none",
                fontSize: "14px",
                opacity: 0.5,
                "&:hover": { opacity: 1 },
              }}
            >
              Главная
            </Typography>

            <Box sx={{ position: "relative" }}>
              <Typography
                component={Link}
                to="/cart"
                sx={{
                  color: "#fff",
                  textDecoration: "none",
                  fontSize: "14px",
                  opacity: 0.5,
                  "&:hover": { opacity: 1 },
                }}
              >
                Корзина
              </Typography>
              {cartData.length > 0 && (
                <Typography
                  sx={{
                    position: "absolute",
                    top: -10,
                    right: -20,
                    color: "#4caf50",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  +{cartData.length}
                </Typography>
              )}
            </Box>

            <Typography
              component={Link}
              to="/contacts"
              sx={{
                color: "#fff",
                textDecoration: "none",
                fontSize: "14px",
                opacity: 0.5,
                "&:hover": { opacity: 1 },
                cursor: "pointer",
              }}
            >
              Контакты
            </Typography>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
