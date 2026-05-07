import React, { useState } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import Cart from '../Cart/Cart';
import './Shop.css';

const products = [
  { id: 1, name: 'Товар 1', image: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Товар 2', image: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Товар 3', image: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Товар 4', image: 'https://via.placeholder.com/150' },
];

function Shop() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="shop">
      <h1>Интернет-магазин</h1>
      <div className="products">
        {products.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
      <Cart cart={cart} />
    </div>
  );
}

export default Shop;