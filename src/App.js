import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer/Footer";
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";
import new_banner from "./Components/Assets/banner_new.png";
import table_banner from "./Components/Assets/banner_table.png";
import chair_banner from "./Components/Assets/banner_chair.png";
import Checkout from './Pages/Checkout/Checkout';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/new"
            element={<ShopCategory banner={new_banner} category="new" />}
          />
          <Route
            path="/table"
            element={<ShopCategory banner={table_banner} category="table" />}
          />
          <Route
            path="/chairs"
            element={<ShopCategory banner={chair_banner} category="chairs" />}
          />
          <Route path="/Product" element={<Product />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Login" element={<LoginSignup />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
