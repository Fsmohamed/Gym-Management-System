// src/contexts/AuthContext.js - DEBUG VERSION
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../config/firebase';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [firestoreUnsubscribe, setFirestoreUnsubscribe] = useState(null);

  console.log('🔄 AuthContext state:', { 
    user: user ? user.email : 'null',
    loading 
  });

  useEffect(() => {
    console.log('🔐 Setting up auth listener...');
    
    const unsubscribeAuth = onAuthStateChanged(
      auth, 
      async (firebaseUser) => {
        console.log('📱 Firebase auth state changed:', firebaseUser?.email || 'No user');
        
        if (firebaseUser) {
          console.log('✅ User logged in:', firebaseUser.email);
          setUser(firebaseUser);
          
          // Set up Firestore listener
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          
          const unsubscribe = onSnapshot(
            userDocRef,
            (docSnapshot) => {
              if (docSnapshot.exists()) {
                setUserData(docSnapshot.data());
              } else {
                setUserData(null);
              }
              setLoading(false);
            },
            (error) => {
              console.error('Firestore error:', error);
              setUserData(null);
              setLoading(false);
            }
          );
          
          setFirestoreUnsubscribe(() => unsubscribe);
          
        } else {
          console.log('🚫 User logged out - clearing all state');
          setUser(null);
          setUserData(null);
          setLoading(false);
          
          // Clean up Firestore listener
          if (firestoreUnsubscribe) {
            firestoreUnsubscribe();
            setFirestoreUnsubscribe(null);
          }
        }
      },
      (error) => {
        console.error('Auth error:', error);
        setLoading(false);
      }
    );

    return () => {
      console.log('🧹 Cleaning up auth listener');
      unsubscribeAuth();
    };
  }, []);

  // CRITICAL: Fix the logout function
  const logout = async () => {
    console.log('🚪 LOGOUT FUNCTION CALLED');
    
    try {
      await signOut(auth);
      console.log('✅ Firebase signOut successful');
      
      return { success: true };
    } catch (error) {
      console.error('❌ Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    userData,
    loading,
    isAuthenticated: !!user,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};