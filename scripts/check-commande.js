const serviceAccount = require('./serviceAccountKey.json');
const { Firestore } = require('@google-cloud/firestore');

const db = new Firestore({
  projectId: serviceAccount.project_id,
  credentials: {
    client_email: serviceAccount.client_email,
    private_key: serviceAccount.private_key,
  },
});

async function listCommandes() {
  try {
    const snapshot = await db.collection('Commande').get();
    if (snapshot.empty) {
      console.log('Aucune commande trouvée dans la collection "Commande".');
      return;
    }
    console.log(`Found ${snapshot.size} documents in 'Commande':`);
    snapshot.forEach((doc) => {
      const data = doc.data();
      console.log(`- ${doc.id}:`, {
        client: data.client || null,
        totalPrice: data.totalPrice || null,
        statut: data.statut || null,
        createdAt: data.createdAt ? data.createdAt.toDate?.() || data.createdAt : null,
      });
    });
  } catch (err) {
    console.error('Erreur lors de la lecture de la collection Commande :', err.message || err);
    process.exit(1);
  }
}

listCommandes();
