// src/services/authService.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

// Inscription d'un nouvel utilisateur
export const signUp = async (email, password, firstName, lastName) => {
  try {
    console.log('Starting signUp for:', email);
    
    // Créer l'utilisateur dans Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    console.log('Firebase Auth user created:', user.uid);

    // Mettre à jour le profil
    await updateProfile(user, {
      displayName: `${firstName} ${lastName}`
    });

    // Créer le document utilisateur dans Firestore
    const userData = {
      uid: user.uid,
      email: email,
      firstName: firstName,
      lastName: lastName,
      displayName: `${firstName} ${lastName}`,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      role: 'user',
      stats: {
        totalWorkouts: 0,
        totalCalories: 0,
        totalTime: 0,
        streak: 0,
        level: 1,
        xp: 0
      },
      membership: {
        type: 'Basic',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        active: true
      },
      achievements: [],
      settings: {
        notifications: true,
        darkMode: false,
        language: 'fr'
      }
    };

    console.log('Creating Firestore document with data:', userData);
    
    await setDoc(doc(db, 'users', user.uid), userData);
    
    console.log('Firestore document created successfully');

    return { success: true, user };
  } catch (error) {
    console.error('Sign up error details:', error);
    
    let errorMessage = 'Une erreur inconnue est survenue';
    
    if (error.code) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'Cet email est déjà utilisé';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Email invalide';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'L\'inscription par email est désactivée';
          break;
        case 'auth/weak-password':
          errorMessage = 'Le mot de passe est trop faible';
          break;
        case 'permission-denied':
          errorMessage = 'Permission refusée. Vérifiez vos règles Firestore';
          break;
        default:
          errorMessage = error.message || 'Erreur lors de l\'inscription';
      }
    }
    
    return { success: false, error: errorMessage };
  }
};

// Connexion utilisateur
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('Sign in error:', error);
    
    let errorMessage = 'Erreur de connexion';
    
    if (error.code) {
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Aucun utilisateur trouvé avec cet email';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Mot de passe incorrect';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email invalide';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Trop de tentatives. Réessayez plus tard';
      }
    }
    
    return { success: false, error: errorMessage };
  }
};

// Déconnexion
export const logout = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: error.message || 'Une erreur inconnue est survenue' };
  }
};

// Réinitialisation du mot de passe
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error) {
    console.error('Reset password error:', error);
    
    let errorMessage = 'Erreur lors de l\'envoi de l\'email';
    
    if (error.code) {
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Aucun utilisateur trouvé avec cet email';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email invalide';
      }
    }
    
    return { success: false, error: errorMessage };
  }
};

// Récupérer les données utilisateur depuis Firestore
export const getUserData = async (uid) => {
  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    } else {
      console.log('No user document found for UID:', uid);
      return { success: false, error: 'Utilisateur non trouvé' };
    }
  } catch (error) {
    console.error('Get user data error:', error);
    return { success: false, error: error.message || 'Une erreur inconnue est survenue' };
  }
};

export { signOut };
