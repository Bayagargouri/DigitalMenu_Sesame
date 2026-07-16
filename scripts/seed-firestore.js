
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');
const seedData = require('./digital-menu-seed-data.json');

admin.initializeApp({
  credential: admin.cert(serviceAccount),
});

const { Firestore } = require('@google-cloud/firestore');
const db = new Firestore({
  projectId: serviceAccount.project_id,
  credentials: {
    client_email: serviceAccount.client_email,
    private_key: serviceAccount.private_key,
  },
});


async function seed() {
  console.log('Import des catégories...');
  const categoryIdByKey = {};

  for (const category of seedData.categories) {
    const docRef = await db.collection('categories').add({
      name: category.name,
    });
    categoryIdByKey[category.key] = docRef.id;
    console.log(`  ✓ ${category.name} -> ${docRef.id}`);
  }

  console.log('Import des produits...');
  for (const product of seedData.products) {
    const categoryId = categoryIdByKey[product.categoryKey];
    if (!categoryId) {
      console.warn(`  ! categoryKey inconnu pour "${product.name}", produit ignoré`);
      continue;
    }
    await db.collection('products').add({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      categoryId,
      available: product.available,
    });
    console.log(`  ✓ ${product.name}`);
  }

  console.log('Import des offres...');
  for (const offer of seedData.offers) {
    await db.collection('offers').add({
      title: offer.title,
      description: offer.description,
      discount: offer.discount,
      startDate: new Date(offer.startDate),
      endDate: new Date(offer.endDate),




      active: offer.active,
    });
    console.log(`  ✓ ${offer.title}`);
  }

  console.log('Import terminé.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Erreur pendant l\'import :', err);
  process.exit(1);
});
