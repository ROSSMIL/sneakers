import { useState, useEffect } from "react";
import ProductsContext from "../../context";
import axios from "axios";

const BASE_URL = "https://69c39e43b780a9ba03e75a1a.mockapi.io/";

function ProductProvider({ children }) {
  const [cartData, setCartData] = useState([]);
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/productsData`);
      setProducts(data);
    } catch (err) {
      console.error("Ошибка загрузки товаров:", err);
    }
  };

  const fetchCartData = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/cartData`);
      setCartData(data);
    } catch (err) {
      console.error("Ошибка загрузки корзины:", err);
    }
  };

  const addToCart = async (obj) => {
    try {
      const findItem = cartData.find(
        (item) => Number(item.parentId) === Number(obj.id),
      );

      if (findItem) {
        await axios.delete(`${BASE_URL}/cartData/${findItem.id}`);
        setCartData((prev) =>
          prev.filter((item) => Number(item.parentId) !== Number(obj.id)),
        );
      } else {
        const itemToCart = { ...obj, parentId: obj.id };
        const { data } = await axios.post(`${BASE_URL}/cartData`, itemToCart);
        setCartData((prev) => [...prev, data]);
      }
    } catch (err) {
      alert("Ошибка при обновлении корзины");
      console.error(err);
    }
  };

  const deleteFromCart = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/cartData/${id}`);
      setCartData((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Ошибка при удалении:", err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        await fetchProducts();
        await fetchCartData();
      } catch (error) {
        console.error("Ошибка инициализации данных:", error);
      }
    };

    loadData();
  }, []);

  return (
    <ProductsContext.Provider
      value={{ products, cartData, addToCart, deleteFromCart }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export default ProductProvider;
