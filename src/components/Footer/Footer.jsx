import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  IconButton,
  Divider,
  TextField,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: "#212121", color: "white", py: 6, mt: "auto" }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          spacing={4}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Контакты
            </Typography>
            <Typography variant="body2" sx={{ color: "#9d9d9d", mb: 1 }}>
              8 800 000 00 00
            </Typography>
            <Typography variant="body2" sx={{ color: "#9d9d9d" }}>
              emailexample@email.com
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} alignItems="flex-start">
            <IconButton sx={{ color: "white" }}>
              <FacebookIcon />
            </IconButton>
            <IconButton sx={{ color: "white" }}>
              <TwitterIcon />
            </IconButton>
            <IconButton sx={{ color: "white" }}>
              <InstagramIcon />
            </IconButton>
          </Stack>
        </Stack>

        <Divider sx={{ my: 4, bgcolor: "#333" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="caption" sx={{ color: "#5c5c5c" }}>
            2026 Сникер-магазин. Все права защищены
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              variant="standard"
              placeholder="Введите свой email:"
              sx={{
                input: { color: "white", fontSize: "14px" },
                "& .MuiInput-underline:before": { borderBottomColor: "#333" },
              }}
            />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
