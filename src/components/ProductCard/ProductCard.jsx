import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className="product-card-link">
      <div className="product-card">
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
        <p>Цена: ${product.price}</p>
        <p>Категория: {product.category}</p>
        <p>Бренд: {product.brand}</p>
        <p>Рейтинг: {product.rating}</p>
      </div>
    </Link>
  );
};

export default ProductCard;