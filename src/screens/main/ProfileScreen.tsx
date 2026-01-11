// src/screens/main/ProfileScreen.js
import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Title, Text, Button, Card, Avatar } from 'react-native-paper';
import { useAuth } from '../../contexts/AuthContext';
import { logout } from '../../services/authService';

const ProfileScreen = () => {
  const { user, userData } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            await logout();
          }
        }
      ]
    );
  };

  const getInitials = () => {
    if (userData && userData.firstName && userData.lastName) {
      return `${userData.firstName[0]}${userData.lastName[0]}`.toUpperCase();
    }
    return 'U';
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.profileHeader}>
          <Avatar.Text
            size={80}
            label={getInitials()}
            style={styles.avatar}
          />
          <Title style={styles.name}>
            {userData?.firstName} {userData?.lastName}
          </Title>
          <Text style={styles.email}>{userData?.email}</Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Informations du compte</Title>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Prénom:</Text>
            <Text style={styles.value}>{userData?.firstName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Nom:</Text>
            <Text style={styles.value}>{userData?.lastName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Rôle:</Text>
            <Text style={styles.value}>{userData?.role || 'Utilisateur'}</Text>
          </View>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={handleLogout}
        icon="logout"
        style={styles.logoutButton}
        buttonColor="#d32f2f"
      >
        Se déconnecter
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  card: {
    marginBottom: 15,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatar: {
    marginBottom: 15,
    backgroundColor: '#6200ee',
  },
  name: {
    fontSize: 24,
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 16,
    color: '#666',
  },
  logoutButton: {
    marginTop: 10,
    paddingVertical: 8,
  },
});

export default ProfileScreen;