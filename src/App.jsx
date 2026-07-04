import { useEffect, useState } from "react";
import "./App.css";

import Nav from "./components/Nav";
import Hero from "./components/Hero";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();

        setProducts(data.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <BrowserRouter>
      <Nav data={products} setProducts={setProducts} />

      <Routes>
        <Route path="/" element={<Hero data={products} />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;