import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

export function subscribeToCategories(onData, onError) {
  const q = query(collection(db, 'categories'), orderBy('name'));
  return onSnapshot(
    q,
    (snapshot) => {
      const categories = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      onData(categories);
    },
    onError
  );
}


export function subscribeToProductsByCategory(categoryId, onData, onError) {
  const q = query(
    collection(db, 'products'),
    where('categoryId', '==', categoryId),
    where('available', '==', true)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const products = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      onData(products);
    },
    onError
  );
}

export async function getAllAvailableProducts() {
  const q = query(collection(db, 'products'), where('available', '==', true));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}


export function subscribeToActiveOffers(onData, onError) {
  const q = query(collection(db, 'offers'), where('active', '==', true));
  return onSnapshot(
    q,
    (snapshot) => {
      const offers = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          // Les Timestamps Firestore sont convertis en objets Date JS
          startDate: data.startDate?.toDate ? data.startDate.toDate() : new Date(data.startDate),
          endDate: data.endDate?.toDate ? data.endDate.toDate() : new Date(data.endDate),
        };
      });
      onData(offers);
    },
    onError
  );
}


/**
 * Crée une nouvelle commande dans la collection Firestore "Commande".
 *
 * @param {Object} params
 * @param {Array}  params.items      Liste des articles du panier [{ id, name, price, quantity, image }]
 * @param {number} params.totalPrice Montant total de la commande
 * @param {Object} params.client     Infos du client { nom, telephone, tableNumero, notes }
 * @returns {Promise<string>} L'id du document créé
 */
export async function createCommande({ items, totalPrice, client }) {
  const commande = {
    client: {
      nom: client.nom,
      telephone: client.telephone,
      tableNumero: client.tableNumero || null,
      notes: client.notes || '',
    },
    articles: items.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      total: Number((item.price * item.quantity).toFixed(2)),
    })),
    totalPrice: Number(totalPrice.toFixed(2)),
    statut: 'en_attente',
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'Commande'), commande);
  return docRef.id;
}
