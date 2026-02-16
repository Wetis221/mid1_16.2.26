import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!product) return null;

  return (
    <div className="product-details">
      <button className="back-button" onClick={() => navigate('/')}>
        Назад к каталогу
      </button>
      <div className="product-details-container">
        <img className="product-image" src={product.thumbnail} alt={product.title} />
        <div className="product-info">
          <h1 className="product-title">{product.title}</h1>
          <p className="product-description">{product.description}</p>
          <p><strong>Цена:</strong> ${product.price}</p>
          <p><strong>Скидка:</strong> {product.discountPercentage}%</p>
          <p><strong>Рейтинг:</strong> {product.rating}</p>
          <p className="nalichie"><strong>В наличии:</strong> {product.stock}</p>
          <p><strong>Бренд:</strong> {product.brand}</p>
          <p><strong>Категория:</strong> {product.category}</p>
          <p><strong>Вес:</strong> {product.weight || 'N/A'}</p>
          <p className='KK'><strong>Доступность:</strong> {product.stock > 0 ? 'В наличии' : 'Нет в наличии'}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;