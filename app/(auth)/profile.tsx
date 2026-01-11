// app/profile/index.tsx - User Profile Screen with Real Editing
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
  Switch,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Header from 'components/Header'; // Fixed import path
import { auth, db } from 'src/config/firebase'; // Fixed import path
import { signOut } from 'src/services/authService'; // Only need signOut
import { doc, updateDoc, serverTimestamp, onSnapshot, setDoc } from 'firebase/firestore'; // Added setDoc

const { width } = Dimensions.get('window');

// User interface matching your Firestore structure
interface UserData {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  photoURL?: string;
  age?: number;
  weight?: number;
  height?: number;
  gender?: string;
  fitnessLevel?: string;
  createdAt: any;
  updatedAt: any;
  role: string;
  stats: {
    totalWorkouts: number;
    totalCalories: number;
    totalTime: number;
    streak: number;
    level: number;
    xp: number;
  };
  membership: {
    type: string;
    expiresAt: string;
    active: boolean;
  };
  achievements: any[];
  settings: {
    notifications: boolean;
    darkMode: boolean;
    language: string;
  };
}

const FITNESS_LEVELS = [
  { label: 'Beginner', value: 'beginner', icon: 'person-outline' },
  { label: 'Intermediate', value: 'intermediate', icon: 'barbell-outline' },
  { label: 'Advanced', value: 'advanced', icon: 'fitness-outline' },
  { label: 'Expert', value: 'expert', icon: 'trophy-outline' },
];

const GENDER_OPTIONS = [
  { label: 'Male', value: 'male', icon: 'male-outline' },
  { label: 'Female', value: 'female', icon: 'female-outline' },
  { label: 'Other', value: 'other', icon: 'person-outline' },
  { label: 'Prefer not to say', value: 'prefer-not-to-say', icon: 'eye-off-outline' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Form state - PRE-POPULATED with current user data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    weight: '',
    height: '',
    gender: '',
    fitnessLevel: 'beginner',
    notifications: true,
    darkMode: false,
  });

  // Load user data on mount and set up real-time listener
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      router.replace('/(auth)/login');
      return;
    }

    // Set up real-time listener for user data
    const userRef = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(userRef, async (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as UserData;
        console.log('Real-time user data update:', data);
        setUserData(data);
        
        // Update form data with current values
        setFormData({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          email: data.email || user.email || '',
          age: data.age?.toString() || '',
          weight: data.weight?.toString() || '',
          height: data.height?.toString() || '',
          gender: data.gender || '',
          fitnessLevel: data.fitnessLevel || 'beginner',
          notifications: data.settings?.notifications ?? true,
          darkMode: data.settings?.darkMode ?? false,
        });
      } else {
        console.log('No user document found, creating one...');
        // Create basic user data structure
        const basicData: UserData = {
          uid: user.uid,
          email: user.email || '',
          firstName: user.displayName?.split(' ')[0] || 'User',
          lastName: user.displayName?.split(' ')[1] || '',
          displayName: user.displayName || 'User',
          photoURL: user.photoURL || '',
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
            language: 'en'
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        try {
          // Create the user document if it doesn't exist
          await setDoc(userRef, basicData);
          setUserData(basicData);
          console.log('Created new user document');
        } catch (error) {
          console.error('Error creating user document:', error);
        }
      }
      setLoading(false);
    }, (error) => {
      console.error('Error listening to user data:', error);
      setLoading(false);
    });

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  // Open edit modal with current data
  const openEditModal = () => {
    if (userData) {
      setFormData({
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        email: userData.email || '',
        age: userData.age?.toString() || '',
        weight: userData.weight?.toString() || '',
        height: userData.height?.toString() || '',
        gender: userData.gender || '',
        fitnessLevel: userData.fitnessLevel || 'beginner',
        notifications: userData.settings?.notifications ?? true,
        darkMode: userData.settings?.darkMode ?? false,
      });
    }
    setShowEditModal(true);
  };

  // Handle sign out
  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await signOut();
              if (result.success) {
                router.replace('/(auth)/login');
              } else {
                Alert.alert('Error', result.error || 'Failed to sign out');
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  // Save profile updates to Firestore
  const handleSaveProfile = async () => {
    try {
      setSaving(true);
      
      const user = auth.currentUser;
      if (!user) {
        Alert.alert('Error', 'User not found. Please log in again.');
        router.replace('/(auth)/login');
        return;
      }

      // Prepare updates object
      const firstName = formData.firstName.trim() || 'User';
      const lastName = formData.lastName.trim();
      const displayName = `${firstName} ${lastName}`.trim();

      // Create update object for Firestore
      const updates: any = {
        firstName,
        lastName,
        displayName,
        updatedAt: serverTimestamp(),
      };

      // Add optional fields
      if (formData.age) {
        const age = parseInt(formData.age);
        if (!isNaN(age) && age > 0) {
          updates.age = age;
        } else {
          updates.age = null; // Remove if invalid
        }
      } else {
        updates.age = null; // Remove if empty
      }
      
      if (formData.weight) {
        const weight = parseFloat(formData.weight);
        if (!isNaN(weight) && weight > 0) {
          updates.weight = weight;
        } else {
          updates.weight = null;
        }
      } else {
        updates.weight = null;
      }
      
      if (formData.height) {
        const height = parseFloat(formData.height);
        if (!isNaN(height) && height > 0) {
          updates.height = height;
        } else {
          updates.height = null;
        }
      } else {
        updates.height = null;
      }
      
      if (formData.gender) {
        updates.gender = formData.gender;
      } else {
        updates.gender = null;
      }
      
      if (formData.fitnessLevel) {
        updates.fitnessLevel = formData.fitnessLevel;
      }

      // Update settings
      updates.settings = {
        notifications: formData.notifications,
        darkMode: formData.darkMode,
        language: userData?.settings?.language || 'en',
      };

      console.log('Saving updates to Firestore:', updates);

      // Update in Firestore
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, updates);

      // Show success and close modal
      setShowEditModal(false);
      Alert.alert('Success', 'Profile updated successfully!');
      
    } catch (error: any) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  // Toggle settings
  const toggleNotification = (value: boolean) => {
    setFormData(prev => ({ ...prev, notifications: value }));
  };

  const toggleDarkMode = (value: boolean) => {
    setFormData(prev => ({ ...prev, darkMode: value }));
  };

  // Calculate BMI
  const calculateBMI = () => {
    if (!formData.weight || !formData.height) return null;
    
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height) / 100;
    
    if (weight && height && !isNaN(weight) && !isNaN(height)) {
      return weight / (height * height);
    }
    return null;
  };

  // Get BMI category
  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: '#3B82F6' };
    if (bmi < 25) return { category: 'Normal', color: '#10B981' };
    if (bmi < 30) return { category: 'Overweight', color: '#F59E0B' };
    return { category: 'Obese', color: '#EF4444' };
  };

  // Format date safely
  const formatDate = (date: any) => {
    try {
      if (!date) return 'N/A';
      if (date.toDate && typeof date.toDate === 'function') {
        return new Date(date.toDate()).toLocaleDateString();
      }
      return new Date(date).toLocaleDateString();
    } catch {
      return 'N/A';
    }
  };

  // Render stats card
  const renderStatCard = (icon: string, value: string | number, label: string, color: string) => (
    <View style={[styles.statCard, { backgroundColor: `${color}15` }]}>
      <Ionicons name={icon as any} size={24} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  // Render edit modal
  const renderEditModal = () => (
    <Modal
      visible={showEditModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => !saving && setShowEditModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ScrollView style={styles.modalScrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity 
                onPress={() => !saving && setShowEditModal(false)}
                disabled={saving}
              >
                <Ionicons name="close" size={24} color={saving ? '#9CA3AF' : '#111827'} />
              </TouchableOpacity>
            </View>

            {/* Personal Information */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              
              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>First Name *</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.firstName}
                    onChangeText={(value) => setFormData(prev => ({ ...prev, firstName: value }))}
                    placeholder="Your first name"
                    editable={!saving}
                  />
                </View>
                
                <View style={[styles.inputGroup, { flex: 1, marginLeft: 12 }]}>
                  <Text style={styles.label}>Last Name</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.lastName}
                    onChangeText={(value) => setFormData(prev => ({ ...prev, lastName: value }))}
                    placeholder="Your last name"
                    editable={!saving}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={[styles.input, styles.disabledInput]}
                  value={formData.email}
                  editable={false}
                  placeholder="Your email"
                />
                <Text style={styles.helperText}>Email cannot be changed</Text>
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Age</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.age}
                    onChangeText={(value) => setFormData(prev => ({ ...prev, age: value.replace(/[^0-9]/g, '') }))}
                    placeholder="Your age"
                    keyboardType="numeric"
                    maxLength={3}
                    editable={!saving}
                  />
                </View>
                
                <View style={[styles.inputGroup, { flex: 1, marginLeft: 12 }]}>
                  <Text style={styles.label}>Gender</Text>
                  <View style={styles.genderContainer}>
                    {GENDER_OPTIONS.map((gender) => (
                      <TouchableOpacity
                        key={gender.value}
                        style={[
                          styles.genderOption,
                          formData.gender === gender.value && styles.genderOptionSelected,
                          saving && styles.disabledOption
                        ]}
                        onPress={() => !saving && setFormData(prev => ({ ...prev, gender: gender.value }))}
                        disabled={saving}
                      >
                        <Ionicons 
                          name={gender.icon as any} 
                          size={16} 
                          color={formData.gender === gender.value ? '#667eea' : '#6B7280'} 
                        />
                        <Text style={[
                          styles.genderOptionText,
                          formData.gender === gender.value && styles.genderOptionTextSelected
                        ]}>
                          {gender.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            </View>

            {/* Body Measurements */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Body Measurements</Text>
              
              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Weight (kg)</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.weight}
                    onChangeText={(value) => setFormData(prev => ({ 
                      ...prev, 
                      weight: value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')
                    }))}
                    placeholder="e.g., 70.5"
                    keyboardType="decimal-pad"
                    editable={!saving}
                  />
                </View>
                
                <View style={[styles.inputGroup, { flex: 1, marginLeft: 12 }]}>
                  <Text style={styles.label}>Height (cm)</Text>
                  <TextInput
                    style={styles.input}
                    value={formData.height}
                    onChangeText={(value) => setFormData(prev => ({ 
                      ...prev, 
                      height: value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')
                    }))}
                    placeholder="e.g., 175"
                    keyboardType="decimal-pad"
                    editable={!saving}
                  />
                </View>
              </View>

              {/* BMI Display */}
              {formData.weight && formData.height && calculateBMI() && (
                <View style={styles.bmiContainer}>
                  <Text style={styles.bmiLabel}>Your BMI:</Text>
                  <View style={styles.bmiValueContainer}>
                    <Text style={styles.bmiValue}>
                      {calculateBMI()!.toFixed(1)}
                    </Text>
                    {calculateBMI() && (
                      <Text style={[
                        styles.bmiCategory,
                        { color: getBMICategory(calculateBMI()!).color }
                      ]}>
                        {getBMICategory(calculateBMI()!).category}
                      </Text>
                    )}
                  </View>
                </View>
              )}
            </View>

            {/* Fitness Level */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Fitness Level</Text>
              <View style={styles.fitnessLevelContainer}>
                {FITNESS_LEVELS.map((level) => (
                  <TouchableOpacity
                    key={level.value}
                    style={[
                      styles.fitnessLevelOption,
                      formData.fitnessLevel === level.value && styles.fitnessLevelOptionSelected,
                      saving && styles.disabledOption
                    ]}
                    onPress={() => !saving && setFormData(prev => ({ ...prev, fitnessLevel: level.value }))}
                    disabled={saving}
                  >
                    <Ionicons 
                      name={level.icon as any} 
                      size={20} 
                      color={formData.fitnessLevel === level.value ? '#667eea' : '#6B7280'} 
                    />
                    <Text style={[
                      styles.fitnessLevelText,
                      formData.fitnessLevel === level.value && styles.fitnessLevelTextSelected
                    ]}>
                      {level.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Settings */}
            <View style={styles.formSection}>
              <Text style={styles.sectionTitle}>Settings</Text>
              <View style={styles.settingsContainer}>
                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="notifications-outline" size={20} color="#6B7280" />
                    <View style={styles.settingContent}>
                      <Text style={styles.settingLabel}>Push Notifications</Text>
                      <Text style={styles.settingDescription}>Receive workout reminders</Text>
                    </View>
                  </View>
                  <Switch
                    value={formData.notifications}
                    onValueChange={toggleNotification}
                    disabled={saving}
                    trackColor={{ false: '#D1D5DB', true: '#667eea' }}
                    thumbColor="#ffffff"
                  />
                </View>
                
                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="moon-outline" size={20} color="#6B7280" />
                    <View style={styles.settingContent}>
                      <Text style={styles.settingLabel}>Dark Mode</Text>
                      <Text style={styles.settingDescription}>Use dark theme</Text>
                    </View>
                  </View>
                  <Switch
                    value={formData.darkMode}
                    onValueChange={toggleDarkMode}
                    disabled={saving}
                    trackColor={{ false: '#D1D5DB', true: '#667eea' }}
                    thumbColor="#ffffff"
                  />
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowEditModal(false)}
                disabled={saving}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton, saving && styles.saveButtonDisabled]}
                onPress={handleSaveProfile}
                disabled={saving || !formData.firstName.trim()}
              >
                {saving ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <>
                    <Ionicons name="save-outline" size={20} color="#ffffff" />
                    <Text style={styles.saveButtonText}>Save Changes</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
        <Text style={styles.errorTitle}>Profile Not Found</Text>
        <Text style={styles.errorText}>Please try logging in again</Text>
        <TouchableOpacity style={styles.errorButton} onPress={() => router.replace('/(auth)/login')}>
          <Text style={styles.errorButtonText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const bmi = calculateBMI();
  const bmiCategory = bmi ? getBMICategory(bmi) : null;

  return (
    <View style={styles.container}>
      <Header
        title="My Profile"
        subtitle="Manage your account and settings"
        showBackButton={true}
        rightAction={
          <TouchableOpacity onPress={openEditModal}>
            <Ionicons name="create-outline" size={24} color="#667eea" />
          </TouchableOpacity>
        }
      />

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.profileHeader}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.profileInfo}>
            <View style={styles.profileImageContainer}>
              <View style={[styles.profileImage, styles.placeholderImage]}>
                <Ionicons name="person" size={32} color="#ffffff" />
              </View>
            </View>
            
            <View style={styles.profileText}>
              <Text style={styles.userName}>{userData.displayName}</Text>
              <Text style={styles.userEmail}>{userData.email}</Text>
              <View style={styles.membershipBadge}>
                <Ionicons name="diamond-outline" size={16} color="#F59E0B" />
                <Text style={styles.membershipText}>{userData.membership?.type || 'Basic'} Member</Text>
              </View>
            </View>
          </View>
          
          <TouchableOpacity style={styles.editProfileButton} onPress={openEditModal}>
            <Ionicons name="create-outline" size={20} color="#667eea" />
            <Text style={styles.editProfileText}>Edit</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Stats Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fitness Stats</Text>
          <View style={styles.statsGrid}>
            {renderStatCard('barbell-outline', userData.stats?.totalWorkouts || 0, 'Workouts', '#667eea')}
            {renderStatCard('flame-outline', userData.stats?.totalCalories || 0, 'Calories', '#EF4444')}
            {renderStatCard('time-outline', userData.stats?.totalTime || 0, 'Minutes', '#10B981')}
            {renderStatCard('trophy-outline', `Level ${userData.stats?.level || 1}`, 'Level', '#F59E0B')}
          </View>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="person-outline" size={20} color="#6B7280" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Full Name</Text>
                <Text style={styles.infoValue}>{userData.displayName}</Text>
              </View>
            </View>
            
            <View style={styles.infoRow}>
              <Ionicons name="mail-outline" size={20} color="#6B7280" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{userData.email}</Text>
              </View>
            </View>
            
            {userData.age && (
              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={20} color="#6B7280" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Age</Text>
                  <Text style={styles.infoValue}>{userData.age} years</Text>
                </View>
              </View>
            )}
            
            {userData.gender && (
              <View style={styles.infoRow}>
                <Ionicons 
                  name={userData.gender === 'male' ? 'male-outline' : userData.gender === 'female' ? 'female-outline' : 'person-outline'} 
                  size={20} 
                  color="#6B7280" 
                />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Gender</Text>
                  <Text style={styles.infoValue}>
                    {userData.gender.charAt(0).toUpperCase() + userData.gender.slice(1)}
                  </Text>
                </View>
              </View>
            )}
            
            {userData.fitnessLevel && (
              <View style={styles.infoRow}>
                <Ionicons name="fitness-outline" size={20} color="#6B7280" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Fitness Level</Text>
                  <Text style={styles.infoValue}>
                    {userData.fitnessLevel.charAt(0).toUpperCase() + userData.fitnessLevel.slice(1)}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Body Metrics */}
        {(userData.weight || userData.height) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Body Metrics</Text>
            <View style={styles.metricsCard}>
              <View style={styles.metricsGrid}>
                {userData.weight && (
                  <View style={styles.metricItem}>
                    <Text style={styles.metricValue}>{userData.weight} kg</Text>
                    <Text style={styles.metricLabel}>Weight</Text>
                  </View>
                )}
                
                {userData.height && (
                  <View style={styles.metricItem}>
                    <Text style={styles.metricValue}>{userData.height} cm</Text>
                    <Text style={styles.metricLabel}>Height</Text>
                  </View>
                )}
                
                {bmi && (
                  <View style={styles.metricItem}>
                    <Text style={[styles.metricValue, { color: bmiCategory?.color }]}>
                      {bmi.toFixed(1)}
                    </Text>
                    <Text style={styles.metricLabel}>BMI</Text>
                    <Text style={[styles.metricCategory, { color: bmiCategory?.color }]}>
                      {bmiCategory?.category}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        )}

        {/* Membership */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Membership</Text>
          <View style={styles.membershipCard}>
            <View style={styles.membershipHeader}>
              <Ionicons name="diamond" size={24} color="#F59E0B" />
              <View style={styles.membershipInfo}>
                <Text style={styles.membershipName}>{userData.membership?.type || 'Basic'} Membership</Text>
                <Text style={styles.membershipStatus}>
                  Status: <Text style={{ color: userData.membership?.active ? '#10B981' : '#EF4444' }}>
                    {userData.membership?.active ? 'Active' : 'Inactive'}
                  </Text>
                </Text>
              </View>
            </View>
            
            {userData.membership?.expiresAt && (
              <View style={styles.membershipExpiry}>
                <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                <Text style={styles.expiryText}>
                  Expires: {formatDate(userData.membership.expiresAt)}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Settings Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="notifications-outline" size={20} color="#6B7280" />
                <View style={styles.settingContent}>
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                  <Text style={styles.settingDescription}>
                    {userData.settings?.notifications ? 'Enabled' : 'Disabled'}
                  </Text>
                </View>
              </View>
              <Ionicons 
                name={userData.settings?.notifications ? 'checkmark-circle' : 'close-circle'} 
                size={24} 
                color={userData.settings?.notifications ? '#10B981' : '#EF4444'} 
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="moon-outline" size={20} color="#6B7280" />
                <View style={styles.settingContent}>
                  <Text style={styles.settingLabel}>Dark Mode</Text>
                  <Text style={styles.settingDescription}>
                    {userData.settings?.darkMode ? 'Enabled' : 'Disabled'}
                  </Text>
                </View>
              </View>
              <Ionicons 
                name={userData.settings?.darkMode ? 'checkmark-circle' : 'close-circle'} 
                size={24} 
                color={userData.settings?.darkMode ? '#10B981' : '#EF4444'} 
              />
            </View>
          </View>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Member since {formatDate(userData.createdAt)}
          </Text>
        </View>
      </ScrollView>

      {renderEditModal()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 16,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  errorButton: {
    backgroundColor: '#667eea',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  errorButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImageContainer: {
    marginRight: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  placeholderImage: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  membershipText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    position: 'absolute',
    top: 24,
    right: 24,
  },
  editProfileText: {
    color: '#667eea',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: (width - 44) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  metricsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  metricItem: {
    flex: 1,
    minWidth: (width - 72) / 2,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  metricCategory: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  membershipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  membershipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  membershipInfo: {
    flex: 1,
    marginLeft: 12,
  },
  membershipName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  membershipStatus: {
    fontSize: 14,
    color: '#6B7280',
  },
  membershipExpiry: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  expiryText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
  },
  settingsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  settingsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingContent: {
    flex: 1,
    marginLeft: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 8,
  },
  signOutText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 32,
    marginTop: 16,
  },
  footerText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  modalScrollView: {
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  formSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  disabledInput: {
    backgroundColor: '#F9FAFB',
    color: '#6B7280',
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  genderContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  genderOptionSelected: {
    backgroundColor: '#E0E7FF',
    borderColor: '#667eea',
    borderWidth: 1,
  },
  disabledOption: {
    opacity: 0.5,
  },
  genderOptionText: {
    fontSize: 12,
    color: '#6B7280',
  },
  genderOptionTextSelected: {
    color: '#667eea',
    fontWeight: '600',
  },
  bmiContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bmiLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  bmiValueContainer: {
    alignItems: 'flex-end',
  },
  bmiValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  bmiCategory: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  fitnessLevelContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  fitnessLevelOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
    minWidth: (width - 96) / 2,
  },
  fitnessLevelOptionSelected: {
    backgroundColor: '#E0E7FF',
    borderColor: '#667eea',
    borderWidth: 1,
  },
  fitnessLevelText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  fitnessLevelTextSelected: {
    color: '#667eea',
    fontWeight: '600',
  },
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#667eea',
    flexDirection: 'row',
    gap: 8,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});