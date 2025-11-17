// Importações compatíveis
import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  deleteDoc, 
  updateDoc,
  query,
  orderBy 
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAj54sVdruca1yJQ9kpN1kliA98ioR73nU",
  authDomain: "catalogo-produtos-mobile.firebaseapp.com",
  projectId: "catalogo-produtos-mobile",
  storageBucket: "catalogo-produtos-mobile.firebasestorage.app",
  messagingSenderId: "132281417894",
  appId: "1:132281417894:web:fc69a6466045472dd07467"
};

// Initialize Firebase
let app;
let db;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  console.log('✅ Firebase inicializado com sucesso');
} catch (error) {
  console.error('❌ Erro ao inicializar Firebase:', error);
}

export { db, app };

// Funções auxiliares simplificadas
export const firestore = {
  // Carrinho
  addToCart: async (product: any) => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const cartRef = doc(collection(db, 'cart'));
    await setDoc(cartRef, {
      product: product,
      quantity: 1,
      createdAt: new Date(),
      productId: product.id
    });
    return cartRef.id;
  },

  updateCartItem: async (itemId: string, quantity: number) => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const cartRef = doc(db, 'cart', itemId);
    await updateDoc(cartRef, {
      quantity: quantity,
      updatedAt: new Date()
    });
  },

  removeFromCart: async (itemId: string) => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const cartRef = doc(db, 'cart', itemId);
    await deleteDoc(cartRef);
  },

  getCart: async () => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const q = query(collection(db, 'cart'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  },

  clearCart: async () => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const cartItems = await firestore.getCart();
    const deletePromises = cartItems.map(item => 
      deleteDoc(doc(db, 'cart', item.id))
    );
    await Promise.all(deletePromises);
  },

  // Favoritos
  addToFavorites: async (product: any) => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const favoriteRef = doc(db, 'favorites', `product_${product.id}`);
    await setDoc(favoriteRef, {
      product: product,
      createdAt: new Date(),
      productId: product.id
    });
  },

  removeFromFavorites: async (productId: number) => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const favoriteRef = doc(db, 'favorites', `product_${productId}`);
    await deleteDoc(favoriteRef);
  },

  getFavorites: async () => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const q = query(collection(db, 'favorites'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => doc.data().product);
  },

  isFavorite: async (productId: number) => {
    if (!db) throw new Error('Firebase não inicializado');
    
    const favoriteRef = doc(db, 'favorites', `product_${productId}`);
    const favoriteDoc = await getDocs(collection(db, 'favorites'));
    return favoriteDoc.docs.some(doc => doc.data().productId === productId);
  }
};