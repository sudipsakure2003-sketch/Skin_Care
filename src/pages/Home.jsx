import React from "react";
import "./Home.css";

const products = [
  {
    id: 1,
    name: "Vitamin C Brightening Serum",
    price: "₹ 799",
    category: "Skincare",
    rating: "4.8 (210)",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc"
  },
  {
    id: 2,
    name: "Hydrating Aloe Vera Gel",
    price: "₹ 399",
    category: "Skincare",
    rating: "4.6 (180)",
    image: "https://m.media-amazon.com/images/I/61A58BcmbmL.jpg"
  },
  {
    id: 3,
    name: "Daily Moisturizing Cream",
    price: "₹ 599",
    category: "Skincare",
    rating: "4.7 (250)",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd"
  },
  {
    id: 4,
    name: "SPF 50 Sunscreen Lotion",
    price: "₹ 699",
    category: "Skincare",
    rating: "4.5 (300)",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908"
  },
  {
    id: 5,
    name: "Charcoal Face Wash",
    price: "₹ 349",
    category: "Skincare",
    rating: "4.4 (150)",
    image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07"
  },
  {
    id: 6,
    name: "Rose Water Toner",
    price: "₹ 299",
    category: "Skincare",
    rating: "4.6 (190)",
    image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137"
  },
  {
    id: 7,
    name: "Night Repair Cream",
    price: "₹ 899",
    category: "Skincare",
    rating: "4.9 (320)",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b"
  },
  {
    id: 8,
    name: "Under Eye Cream",
    price: "₹ 499",
    category: "Skincare",
    rating: "4.3 (110)",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273"
  },
  {
    id: 9,
    name: "Clay Face Mask",
    price: "₹ 549",
    category: "Skincare",
    rating: "4.5 (140)",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571"
  },
  {
    id: 10,
    name: "Lip Care Balm",
    price: "₹ 199",
    category: "Skincare",
    rating: "4.7 (210)",
    image: "https://images.mamaearth.in/catalog/product/7/_/7_209.jpg?format=auto&height=600"
  }
];

const Home = ({ addToCart }) => {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to V Gorgeous Care ✨</h1>
          <p>
            Premium skincare products crafted with love and care to enhance your
            natural beauty.
          </p>
          <button className="hero-btn">Shop Now</button>
        </div>
      </section>

      <section className="products">
        <h2>Our Skincare Collection</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h4>{product.name}</h4>
              <p className="price">{product.price}</p>
              <p className="category">{product.category}</p>
              <p className="rating">⭐ {product.rating}</p>

              {/*  Add To Cart Working */}
              <button 
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home; 