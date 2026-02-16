import React, { useState, useEffect } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import './ProductsPage.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products${search ? `/search?q=${search}` : ''}`);
        const data = await response.json();
        setProducts(data.products || []);
        setError(null);
      } catch (err) {
        setError('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  return (
    <div className="products-page">
      <h1>Каталог товаров</h1>
      <input
        type="text"
        placeholder="Поиск товаров..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && products.length === 0 && <p>No products found</p>}
      <ProductList products={products} />
    </div>
  );
};

export default ProductsPage;