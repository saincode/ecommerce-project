import axios from 'axios';
import { useEffect, useState, useCallback } from 'react';
import { Header } from "../../components/Header";
import { CategoryBar } from '../../components/CategoryBar';
import { GoalSearchBar } from '../../components/GoalSearchBar';
import { analyzeIntent } from '../../utils/IntentAnalyzer';
import { buildSearchQuery } from '../../utils/ProductMatcher';
import "./HomePage.css";
import { ProductsGrid } from './ProductsGrid';

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);

  // Raw query typed by the user (bound to Header search bar)
  const [searchQuery, setSearchQuery] = useState('');

  // NLP analysis results — updated whenever searchQuery changes
  const [searchMode,      setSearchMode]      = useState('exact'); // 'exact' | 'nlp'
  const [resolvedKeyword, setResolvedKeyword] = useState('');      // keyword sent to backend

  const fetchProducts = useCallback(async (query) => {
    try {
      // ── NLP Pipeline ────────────────────────────────────────────────────
      // 1. Analyse intent
      const intentResult = analyzeIntent(query);

      // 2. Map intent → backend keyword
      const backendQuery = buildSearchQuery(intentResult);

      // 3. Store metadata for GoalSearchBar display
      setSearchMode(intentResult.mode);
      setResolvedKeyword(backendQuery);

      // 4. Fetch from backend
      const params = backendQuery ? { search: backendQuery } : {};
      const response = await axios.get('/api/products', { params });
      setProducts(response.data);
    } catch (err) {
      console.error('Product fetch error:', err);
    }
  }, []);

  useEffect(() => {
    fetchProducts(searchQuery);
  }, [searchQuery, fetchProducts]);

  return (
    <>
      <Header cart={cart} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CategoryBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="home-page">
        {/* NLP hint strip — shows examples when idle, result label when active */}
        <GoalSearchBar
          searchQuery={searchQuery}
          searchMode={searchMode}
          resolvedKeyword={resolvedKeyword}
        />
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
