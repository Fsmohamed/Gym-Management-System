// components/LogoutButton.js
import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Modal,
  View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useRouter, useSegments } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const LogoutButton = ({ 
  style, 
  text = "Logout", 
  showIcon = true,
  variant = 'default' // 'default', 'icon-only', 'text-only'
}) => {
  const { logout } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    
    try {
      const result = await logout();
      
      if (result.success) {
        // Redirect to login page if not already there
        if (!segments.includes('login')) {
          router.replace('/(auth)/login');
        }
      } else {
        Alert.alert('Error', result.error || 'Failed to logout');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
      setShowConfirmModal(false);
    }
  };

  const confirmLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: handleLogout }
      ]
    );
  };

  const showCustomModal = () => {
    setShowConfirmModal(true);
  };

  const renderButtonContent = () => {
    if (isLoggingOut) {
      return <ActivityIndicator color="#fff" />;
    }

    if (variant === 'icon-only') {
      return <Ionicons name="log-out-outline" size={24} color="#fff" />;
    }

    if (variant === 'text-only') {
      return <Text style={styles.buttonText}>{text}</Text>;
    }

    return (
      <>
        {showIcon && <Ionicons name="log-out-outline" size={20} color="#fff" style={styles.icon} />}
        <Text style={styles.buttonText}>{text}</Text>
      </>
    );
  };

  return (
    <>
      <TouchableOpacity
        style={[
          styles.button,
          variant === 'icon-only' && styles.iconButton,
          style
        ]}
        onPress={confirmLogout} // or showCustomModal for modal
        disabled={isLoggingOut}
      >
        {renderButtonContent()}
      </TouchableOpacity>

      {/* Optional Modal Implementation */}
      <Modal
        visible={showConfirmModal}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm Logout</Text>
            <Text style={styles.modalMessage}>Are you sure you want to logout?</Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowConfirmModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.logoutButton]}
                onPress={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.logoutButtonText}>Logout</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#ff3b30',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 100,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    padding: 0,
    minWidth: 0,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  icon: {
    marginRight: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '80%',
    maxWidth: 300,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  cancelButton: {
    backgroundColor: '#f2f2f2',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#ff3b30',
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default LogoutButton;