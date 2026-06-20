import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from "../../components/Header";
import { CategoryBar } from '../../components/CategoryBar';
import "./HomePage.css";
import { ProductsGrid } from './ProductsGrid';

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const getHomeData = async () => {
      const params = searchQuery ? { search: searchQuery } : {};
      const response = await axios.get('/api/products', { params });
      setProducts(response.data);
    }
    getHomeData();
  }, [searchQuery]);


  return (
    <>
      <Header cart={cart} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CategoryBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}

