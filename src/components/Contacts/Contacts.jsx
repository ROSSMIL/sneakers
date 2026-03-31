import React from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Divider,
  TextField,
  Button,
} from "@mui/material";

import snapchatLogo from "../../assets/snapchat.png";
import facebookLogo from "../../assets/facebook.png";
import xLogo from "../../assets/x.png";

const Contacts = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          Контакты
        </Typography>
        <Divider sx={{ borderColor: "#f3f3f3" }} />
      </Box>

      <Grid container spacing={6}>
        <Grid item xs={12} md={8}>
          <Box sx={{ color: "grey", mb: 4 }}>
            <Typography>8 800 000 00 00</Typography>
            <Typography>emailexample@email.com</Typography>
          </Box>

          <Box
            component="form"
            noValidate
            sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}
          >
            <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
              <TextField
                placeholder="Ваш email"
                variant="outlined"
                sx={{
                  backgroundColor: "#f4f4f4",
                  "& fieldset": { border: "none" },
                  borderRadius: 1,
                  flex: 1,
                }}
              />
              <TextField
                placeholder="Ваше имя"
                variant="outlined"
                sx={{
                  backgroundColor: "#f4f4f4",
                  "& fieldset": { border: "none" },
                  borderRadius: 1,
                  flex: 1,
                }}
              />
            </Box>

            <TextField
              fullWidth
              placeholder="Введите сообщение"
              multiline
              rows={3}
              variant="outlined"
              sx={{
                backgroundColor: "#f4f4f4",
                "& fieldset": { border: "none" },
                borderRadius: 1,
              }}
            />

            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#1a1a1a",
                  color: "white",
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  borderRadius: "8px",
                  "&:hover": { backgroundColor: "black" },
                }}
              >
                Отправить
              </Button>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box
            sx={{
              backgroundColor: "#f9f9f9",
              p: 4,
              borderRadius: 4,
              textAlign: "center",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Найдите нас на:
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
              <a href="https://snapchat.com" target="_blank" rel="noreferrer">
                <img
                  src={snapchatLogo}
                  alt="Snapchat"
                  style={{ width: 50, height: 50 }}
                />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <img
                  src={facebookLogo}
                  alt="Facebook"
                  style={{ width: 50, height: 50 }}
                />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                <img src={xLogo} alt="X" style={{ width: 50, height: 50 }} />
              </a>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contacts;
