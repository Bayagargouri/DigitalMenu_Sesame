import { useEffect, useState } from 'react';
import { subscribeToCategories } from '../services/firestoreService';


export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToCategories(
      (data) => {
        setCategories(data);
        setIsLoading(false);
        setError(null);
      },
      () => {
        setError('Impossible de charger les catégories.');
        setIsLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { categories, isLoading, error };
}
