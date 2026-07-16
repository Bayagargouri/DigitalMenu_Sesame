import { useEffect, useMemo, useState } from 'react';
import { getAllAvailableProducts } from '../services/firestoreService';

export function useMenuSearch() {
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getAllAvailableProducts()
      .then(setAllProducts)
      .finally(() => setIsLoading(false));
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return allProducts.filter((p) => p.name?.toLowerCase().includes(lowerQuery));
  }, [query, allProducts]);

  return { query, setQuery, results, isLoading };
}
