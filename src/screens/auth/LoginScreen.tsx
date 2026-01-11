// src/screens/auth/LoginScreen.js
import { useRouter } from 'expo-router';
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
import { signIn } from 'src/services/authService';



import { StackNavigationProp } from '@react-navigation/stack';

type LoginScreenProps = {
  navigation: StackNavigationProp<any>;
};

const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter(); // ← Get the router

  const validateForm = () => {
    if (!email.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre email');
      return false;
    }
    if (!password) {
      Alert.alert('Erreur', 'Veuillez entrer votre mot de passe');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    console.log('🎯 handleLogin function called!');
    
    if (!validateForm()) {
      console.log('❌ Form validation failed');
      return;
    }
  
    console.log('🔐 Calling signIn function...');
    console.log('Email to login:', email);
    
    setLoading(true);
    
    try {
      const result = await signIn(email, password);
      console.log('📦 SignIn result received:', result);
      
      setLoading(false);
  
      if (result.success) {
        console.log('🎉 Login successful!');
        console.log('User UID:', result.user?.uid);
        
        // DIRECT NAVIGATION WITHOUT ALERT
        // Use replace to navigate to index and remove login from stack
        console.log('🔄 Redirecting to index...');
        router.replace('/');
        
      } else {
        console.log('❌ Login failed:', result.error);
        Alert.alert('Erreur', result.error || 'Erreur inconnue');
      }
    } catch (error) {
      console.log('🔥 Error in handleLogin:', error);
      setLoading(false);
      Alert.alert('Erreur', 'Une erreur est survenue lors de la connexion');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <Title style={styles.title}>Connexion</Title>
          <Text style={styles.subtitle}>
            Connectez-vous à votre compte
          </Text>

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

          <Button
            mode="text"
            onPress={() => navigation.navigate('ForgotPassword')}
            style={styles.forgotButton}
          >
            Mot de passe oublié?
          </Button>

          <Button
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.loginButton}
          >
            Se connecter
          </Button>

          <View style={styles.registerContainer}>
            <Text>Vous n'avez pas de compte? </Text>
            <Button
              mode="text"
              onPress={() => router.push('/register')} // ← Use router to navigate
              compact
            >
              S'inscrire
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
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  loginButton: {
    paddingVertical: 8,
    marginBottom: 20,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoginScreen;


