import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { products } from '../data/products';

export const seedProducts = async () => {
  try {
    const productsCol = collection(db, 'products');
    const snapshot = await getDocs(productsCol);

    if (snapshot.empty) {
      console.log('Firestore "products" collection is empty. Seeding default products...');
      
      // Upload each product using its original ID as the Firestore document ID
      const seedPromises = products.map(product => {
        const docRef = doc(db, 'products', product.id);
        return setDoc(docRef, product);
      });

      await Promise.all(seedPromises);
      console.log('Successfully seeded 24 products to Firestore!');
      return true;
    } else {
      console.log('Firestore "products" collection already contains data. Skipping seeding.');
      return false;
    }
  } catch (error) {
    console.error('Error seeding products to Firestore:', error);
    return false;
  }
};
