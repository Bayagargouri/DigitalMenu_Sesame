# Digital Menu App — React Native (Expo)

Application mobile permettant aux clients d'un restaurant de consulter le menu après avoir scanné un QR Code.

Portage de la version Flutter vers **React Native + Expo**, même fonctionnalités, même architecture logique.

## Stack technique

- React Native (Expo SDK 51)
- React Navigation (native-stack)
- Firebase JS SDK — Cloud Firestore
- Images stockées en local dans `assets/images/` (pas de Firebase Storage)
- Architecture en couches (équivalent MVC) :
  - `src/services/` → accès brut à Firestore (`firestoreService.js`)
  - `src/hooks/` → "Controllers" : logique métier + état (hooks React)
  - `src/screens/` → écrans (Views)
  - `src/components/` → composants UI réutilisables
  - `src/assets/imageMap.js` → résolution nom de fichier → asset local

## Structure du projet

```
App.js
src/
├── config/
│   └── firebase.js          # config + init Firestore
├── core/
│   └── theme.js              # couleurs, spacing, typographie
├── services/
│   └── firestoreService.js   # tous les accès Firestore
├── hooks/                    # équivalent "controllers"
│   ├── useCategories.js
│   ├── useProducts.js
│   ├── useOffers.js
│   └── useMenuSearch.js
├── screens/
│   ├── SplashScreen.js
│   ├── QrScanScreen.js
│   ├── HomeScreen.js
│   ├── CategoryListScreen.js
│   ├── ProductListScreen.js
│   ├── ProductDetailScreen.js
│   ├── OffersScreen.js
│   └── SearchScreen.js
├── components/
│   ├── CategoryCard.js
│   ├── ProductCard.js
│   └── OfferCard.js
└── assets/
    └── imageMap.js
assets/images/                # images des plats (jpg/png)
```

## ⚠️ Point technique important : les images locales

Metro (le bundler de React Native) **n'accepte pas** `require('./images/' + variable)` :
le chemin doit être connu à la compilation. On utilise donc une table de correspondance
explicite dans `src/assets/imageMap.js` entre le nom de fichier stocké dans Firestore
(`"pizza.jpg"`) et l'asset local (`require('../../assets/images/pizza.jpg')`).

**Quand tu ajoutes une nouvelle image**, il faut :
1. Déposer le fichier dans `assets/images/`
2. Ajouter une ligne dans `imageMap.js`

Des images de démonstration (couleurs unies) sont déjà présentes pour `pizza.jpg`,
`burger.jpg`, `pasta.jpg`, `salad.jpg`, `dessert.jpg` — remplace-les par tes vraies photos.

## Mise en route

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer Firebase

Crée un projet sur https://console.firebase.google.com, active **Cloud Firestore**,
puis récupère la config web (Paramètres du projet > Vos applications > Config SDK)
et colle-la dans `src/config/firebase.js` :

```js
const firebaseConfig = {
  apiKey: '...',
  authDomain: '...',
  projectId: '...',
  storageBucket: '...',
  messagingSenderId: '...',
  appId: '...',
};
```

### 3. Structure Firestore attendue

**Collection `categories`**
```json
{ "name": "Pizzas" }
```

**Collection `products`**
```json
{
  "name": "Pizza Margherita",
  "description": "Tomate, mozzarella, basilic frais",
  "price": 18.5,
  "image": "pizza.jpg",
  "categoryId": "<id du document dans categories>",
  "available": true
}
```

**Collection `offers`**
```json
{
  "title": "Happy Hour",
  "description": "-20% sur toutes les pizzas de 17h à 19h",
  "discount": 20,
  "startDate": "<Timestamp>",
  "endDate": "<Timestamp>",
  "active": true
}
```

Règles de sécurité recommandées (lecture publique, écriture bloquée côté client) : `firestore.rules`.

### 4. Lancer l'application

```bash
npx expo start
```

Scanne le QR code avec l'app **Expo Go** (Android/iOS), ou lance un émulateur :

```bash
npm run android
npm run ios
```

## Parcours utilisateur

1. **Splash Screen** → logo (2s)
2. **Scan QR Code** → ouverture caméra (`expo-camera`), détection automatique
3. **Accueil** → offres en avant + grille des catégories + accès recherche
4. **Catégories** → liste complète
5. **Plats par catégorie** → liste filtrée par `categoryId`
6. **Détail du plat** → image, nom, description, prix
7. **Offres** → promotions actives et valides à la date du jour
8. **Recherche** → filtrage en temps réel par nom de plat

## Notes techniques

- `useOffers` filtre côté client les offres `active == true` **et** dont la date du jour
  est comprise entre `startDate` et `endDate`.
- Les images manquantes dans `imageMap.js` affichent un placeholder plutôt que de crasher l'app.
- Le scan QR utilise `expo-camera` (`CameraView` + `onBarcodeScanned`). Un lien "Continuer
  sans scanner (démo)" est prévu pour tester sans caméra physique.
- Firestore est initialisé avec `experimentalForceLongPolling: true`, ce qui évite des
  problèmes de connexion fréquents avec Firestore sous Expo Go.
