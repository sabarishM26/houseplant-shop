import { Routes, Route } from "react-router-dom";
import Header from "./herder";
import LandingPage from "./landingspace";
import Products from "./product";
import Cart from "./cart";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
