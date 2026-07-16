const serviceAccount = require('./serviceAccountKey.json');
const { Firestore } = require('@google-cloud/firestore');

const db = new Firestore({
  projectId: serviceAccount.project_id,
  credentials: {
    client_email: serviceAccount.client_email,
    private_key: serviceAccount.private_key,
  },
});

async function addTestCommande() {
  const commande = {
    client: { nom: 'Test Client', telephone: '55123456', tableNumero: '12', notes: 'Test' },
    articles: [
      { productId: 'test-prod-1', name: 'Pizza Margherita', price: 18.5, quantity: 1, total: 18.5 },
    ],
    totalPrice: 18.5,
    statut: 'en_attente',
    createdAt: new Date(),
  };

  try {
    const ref = await db.collection('Commande').add(commande);
    console.log('Commande de test ajoutée, id =', ref.id);
  } catch (err) {
    console.error('Erreur lors de l\'ajout de la commande de test :', err.message || err);
    process.exit(1);
  }
}

addTestCommande();
