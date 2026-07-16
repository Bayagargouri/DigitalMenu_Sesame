import { useEffect, useState } from 'react';
import { subscribeToProductsByCategory } from '../services/firestoreService';

export function useProducts(categoryId) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!categoryId) return;
    setIsLoading(true);
    const unsubscribe = subscribeToProductsByCategory(
      categoryId,
      (data) => {
        setProducts(data);
        setIsLoading(false);
        setError(null);
      },
      () => {
        setError('Impossible de charger les produits.');
        setIsLoading(false);
      }
    );
    return () => unsubscribe();
  }, [categoryId]);

  return { products, isLoading, error };
}
