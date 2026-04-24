import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Component/Header";
import Footer from "./Component/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Adminpage from "./pages/Adminpage";
import Userpage from "./pages/Userpage";
import Cart from "./pages/Cart";

import "./App.css";

function App() {

  // ===============================
  // Cart State
  // ===============================
  const [cartItems, setCartItems] = useState([]);

  // ===============================
  // Add To Cart Function (With Quantity + No Duplicate)
  // ===============================
  const addToCart = (product) => {
    const existingProduct = cartItems.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      // If product already in cart → increase quantity
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // If product not in cart → add new with quantity 1
      setCartItems([
        ...cartItems,
        { ...product, quantity: 1 }
      ]);
    }
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">

        {/* Header with Cart Count */}
        <Header cartCount={cartItems.length} />

        <main className="main-content">
          <Routes>

            {/* Home Page */}
            <Route 
              path="/" 
              element={<Home addToCart={addToCart} />} 
            />

            {/* Other Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/adminpage" element={<Adminpage />} />
            <Route path="/userpage" element={<Userpage />} />

            {/* Cart Page */}
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cartItems={cartItems} 
                  setCartItems={setCartItems} 
                />
              } 
            />

          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;