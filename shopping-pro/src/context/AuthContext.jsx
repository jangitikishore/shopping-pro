import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Monitor user state from Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        try {
          // Fetch additional user info (name, avatar) from Firestore
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(userDocRef);
          
          if (docSnap.exists()) {
            const profileData = docSnap.data();
            setCurrentUser({
              id: firebaseUser.uid,
              name: profileData.name,
              email: firebaseUser.email,
              avatar: profileData.avatar
            });
          } else {
            // Fallback if document doesn't exist yet (e.g. race conditions)
            setCurrentUser({
              id: firebaseUser.uid,
              name: firebaseUser.displayName || 'ShopSphere User',
              email: firebaseUser.email,
              avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(firebaseUser.email)}`
            });
          }
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Error fetching user profile from Firestore:", error);
          // Still sign them in with basic credentials
          setCurrentUser({
            id: firebaseUser.uid,
            name: 'ShopSphere User',
            email: firebaseUser.email,
            avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(firebaseUser.email)}`
          });
          setIsAuthenticated(true);
        }
      } else {
        setCurrentUser(null);
        setIsAuthenticated(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sign up a new user using Firebase Auth + Firestore
  const signup = async (userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );
      
      const uid = userCredential.user.uid;
      const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(userData.fullName)}`;

      // Save user profile details to Firestore
      await setDoc(doc(db, 'users', uid), {
        name: userData.fullName,
        email: userData.email,
        avatar: avatarUrl,
        createdAt: new Date().toISOString()
      });

      return { success: true, message: "Account created successfully!" };
    } catch (error) {
      console.error("Firebase Signup Error:", error);
      let friendlyMessage = "Failed to create account. Please try again.";
      if (error.code === 'auth/email-already-in-use') {
        friendlyMessage = "This email is already in use.";
      } else if (error.code === 'auth/weak-password') {
        friendlyMessage = "Password is too weak.";
      } else if (error.code === 'auth/invalid-email') {
        friendlyMessage = "Invalid email formatting.";
      }
      return { success: false, message: friendlyMessage };
    }
  };

  // Log in user using Firebase Auth
  const login = async (email, password, rememberMe) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      if (rememberMe) {
        localStorage.setItem('shopsphere_remembered_email', email);
      } else {
        localStorage.removeItem('shopsphere_remembered_email');
      }

      return { success: true, message: "Logged in successfully!" };
    } catch (error) {
      console.error("Firebase Login Error:", error);
      let friendlyMessage = "Invalid email or password.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        friendlyMessage = "Incorrect email or password details.";
      } else if (error.code === 'auth/invalid-credential') {
        friendlyMessage = "Incorrect email or password details.";
      } else if (error.code === 'auth/too-many-requests') {
        friendlyMessage = "Too many login attempts. Account temporarily locked.";
      }
      return { success: false, message: friendlyMessage };
    }
  };

  // Log out user
  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true, message: "Logged out successfully." };
    } catch (error) {
      console.error("Firebase Logout Error:", error);
      return { success: false, message: "Logout failed. Please try again." };
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
