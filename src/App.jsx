import React, { useContext } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  GlobalStyles,
  CssBaseline,
  Divider,
} from "@mui/material";
import { Routes, Route } from "react-router-dom";
import productsContext from "./context";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ProductCard from "./components/ProductCard/ProductCard";
import News from "./components/News/News";
import Cart from "./Pages/Cart";
import Contacts from "./components/Contacts/Contacts";

function App() {
  const { products, cartData, addToCart } = useContext(productsContext);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: { margin: 0, padding: 0, backgroundColor: "white" },
          "#root": { width: "100vw", maxWidth: "100%", margin: 0, padding: 0 },
        }}
      />

      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Container maxWidth="lg" sx={{ py: 4 }}>
              <News />
              <Box sx={{ mb: 4, mt: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                  Товары
                </Typography>
                <Divider sx={{ borderColor: "#f3f3f3" }} />
              </Box>
              <Grid container spacing={4}>
                {products.map((item) => (
                  <Grid item xs={12} sm={6} md={3} key={item.id}>
                    <ProductCard
                      item={item}
                      onAdd={addToCart}
                      isAdded={cartData.some(
                        (obj) => Number(obj.parentId) === Number(item.id),
                      )}
                    />
                  </Grid>
                ))}
              </Grid>
            </Container>
          }
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>

      <Footer />
    </Box>
  );
}

export default App;
