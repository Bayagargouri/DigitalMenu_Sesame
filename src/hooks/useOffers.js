import { useEffect, useState } from 'react';
import { subscribeToActiveOffers } from '../services/firestoreService';

function isCurrentlyValid(offer) {
  const now = new Date();
  return offer.active && now > offer.startDate && now < offer.endDate;
}

export function useOffers() {
  const [offers, setOffers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToActiveOffers(
      (data) => {
        setOffers(data.filter(isCurrentlyValid));
        setIsLoading(false);
        setError(null);
      },
      () => {
        setError('Impossible de charger les offres.');
        setIsLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  return { offers, isLoading, error };
}
