// src/screens/auth/RegisterScreen.js
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { TextInput, Button, Text, Title } from 'react-native-paper';
import { signUp } from 'src/services/authService';
import { useRouter } from 'expo-router'; // ADD THIS IMPORT

const RegisterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter(); // ADD THIS

  // Validation du formulaire
  const validateForm = () => {
    if (!firstName.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre prénom');
      return false;
    }
    if (!lastName.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre nom');
      return false;
    }
    if (!email.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre email');
      return false;
    }
    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Erreur', 'Email invalide');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return false;
    }
    return true;
  };

  // Gérer l'inscription
  // In RegisterScreen.js
const handleRegister = async () => {
  if (!validateForm()) return;

  console.log('🚀 Starting registration process...');
  
  setLoading(true);
  
  try {
    console.log('📤 Calling signUp function...');
    const result = await signUp(email, password, firstName, lastName);
    
    console.log('📦 Registration result:', result);
    
    if (result.success) {
      console.log('🎉 Registration successful!');
      console.log('User UID:', result.user?.uid);
      console.log('User email:', result.user?.email);
      
      // Check if user is actually authenticated
      console.log('🔐 Current auth state:', result.user ? 'User exists' : 'No user');
      
      // Add a small delay before navigation
      setTimeout(() => {
        console.log('🔄 Redirecting to index after delay...');
        
        // Try different navigation methods
        if (router) {
          console.log('📱 Using router navigation');
          router.replace('/');
          // OR try router.push('/');
        } else {
          console.log('📱 Using navigation prop');
          navigation.replace('Home'); // or navigation.navigate('Home')
        }
      }, 1000); // 1 second delay
      
    } else {
      console.error('❌ Registration failed:', result.error);
      Alert.alert('Erreur', result.error || 'Erreur lors de l\'inscription');
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('🔥 Registration error:', error);
      Alert.alert('Erreur', 'Une erreur est survenue: ' + error.message);
    } else {
      console.error('🔥 Registration error:', error);
      Alert.alert('Erreur', 'Une erreur est survenue.');
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <Title style={styles.title}>Inscription</Title>
          <Text style={styles.subtitle}>
            Créez votre compte
          </Text>

          <TextInput
            label="Prénom"
            value={firstName}
            onChangeText={setFirstName}
            mode="outlined"
            style={styles.input}
            autoCapitalize="words"
            left={<TextInput.Icon icon="account" />}
          />

          <TextInput
            label="Nom"
            value={lastName}
            onChangeText={setLastName}
            mode="outlined"
            style={styles.input}
            autoCapitalize="words"
            left={<TextInput.Icon icon="account" />}
          />

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            left={<TextInput.Icon icon="email" />}
          />

          <TextInput
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            style={styles.input}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            left={<TextInput.Icon icon="lock" />}
            right={
              <TextInput.Icon
                icon={showPassword ? 'eye-off' : 'eye'}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />

          <TextInput
            label="Confirmer le mot de passe"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            mode="outlined"
            style={styles.input}
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
            left={<TextInput.Icon icon="lock-check" />}
            right={
              <TextInput.Icon
                icon={showConfirmPassword ? 'eye-off' : 'eye'}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
          />

          <Button
            mode="contained"
            onPress={handleRegister}
            loading={loading}
            disabled={loading}
            style={styles.registerButton}
          >
            S'inscrire
          </Button>

          <View style={styles.loginContainer}>
            <Text>Vous avez déjà un compte? </Text>
            <Button
              mode="text"
              onPress={() => {
                // Use router navigation instead of navigation prop
                if (router) {
                  router.push('/login'); // or '/(auth)/login' depending on your setup
                } else {
                  navigation.navigate('Login');
                }
              }}
              compact
            >
              Se connecter
            </Button>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    marginBottom: 15,
  },
  registerButton: {
    paddingVertical: 8,
    marginTop: 10,
    marginBottom: 20,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RegisterScreen;