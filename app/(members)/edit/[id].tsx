// // app/members/edit/[id].tsx
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   ScrollView,
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform
// } from 'react-native';
// import { useRouter, useLocalSearchParams } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import membersService from 'src/services/membreService';
// import type { Member } from 'src/services/membreService';

// export default function EditMemberScreen() {
//   const router = useRouter();
//   const { id } = useLocalSearchParams();
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [member, setMember] = useState<Member | null>(null);
  
//   // Form state
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     membershipType: 'basic' as 'basic' | 'premium' | 'vip',
//     isActive: true,
//   });

//   const [errors, setErrors] = useState<Record<string, string>>({});

//   // Load member data when component mounts
//   useEffect(() => {
//     if (id && typeof id === 'string') {
//       loadMember(id);
//     }
//   }, [id]);

//   const loadMember = async (memberId: string) => {
//     try {
//       setLoading(true);
//       console.log(`Loading member with ID: ${memberId}`);
      
//       const memberData = await membersService.getMemberById(memberId);
      
//       if (memberData) {
//         setMember(memberData);
//         setFormData({
//           firstName: memberData.firstName,
//           lastName: memberData.lastName,
//           email: memberData.email,
//           phone: memberData.phone || '',
//           membershipType: memberData.membershipType,
//           isActive: memberData.isActive,
//         });
//         console.log('Member data loaded successfully');
//       } else {
//         Alert.alert('Error', 'Member not found');
//         router.push('/');
//       }
//     } catch (error: any) {
//       console.error('Error loading member:', error);
//       Alert.alert('Error', 'Failed to load member data');
//       router.push('/');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Validate form
//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.firstName.trim()) {
//       newErrors.firstName = 'First name is required';
//     }

//     if (!formData.lastName.trim()) {
//       newErrors.lastName = 'Last name is required';
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle form submission
//   const handleSubmit = async () => {
//     if (!id || typeof id !== 'string') {
//       Alert.alert('Error', 'Invalid member ID');
//       return;
//     }

//     if (!validateForm()) {
//       Alert.alert('Validation Error', 'Please fix the errors in the form');
//       return;
//     }

//     try {
//       setSaving(true);
//       console.log('Updating member with data:', formData);

//       // Prepare update data
//       const updateData = {
//         firstName: formData.firstName.trim(),
//         lastName: formData.lastName.trim(),
//         email: formData.email.trim(),
//         phone: formData.phone.trim(),
//         membershipType: formData.membershipType,
//         isActive: formData.isActive,
//       };

//       // Call the updateMember function from your service
//       const success = await membersService.updateMember(id, updateData);

//       if (success) {
//         Alert.alert(
//           'Success',
//           'Member updated successfully!',
//           [
//             {
//               text: 'OK',
//               onPress: () => router.push('/members')
//             }
//           ]
//         );
//       } else {
//         throw new Error('Update failed');
//       }
//     } catch (error: any) {
//       console.error('Error updating member:', error);
//       Alert.alert(
//         'Error',
//         error.message || 'Failed to update member. Please try again.'
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Handle input changes
//   const handleInputChange = (field: keyof typeof formData, value: string) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }));
    
//     // Clear error for this field if it exists
//     if (errors[field]) {
//       setErrors(prev => ({
//         ...prev,
//         [field]: ''
//       }));
//     }
//   };

//   // Toggle membership type
//   const toggleMembershipType = (type: 'basic' | 'premium' | 'vip') => {
//     setFormData(prev => ({
//       ...prev,
//       membershipType: type
//     }));
//   };

//   // Toggle active status
//   const toggleActiveStatus = (status: boolean) => {
//     setFormData(prev => ({
//       ...prev,
//       isActive: status
//     }));
//   };

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#667eea" />
//         <Text style={styles.loadingText}>Loading member data...</Text>
//       </View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={styles.container}
//     >
//       <ScrollView 
//         style={styles.scrollView}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <TouchableOpacity 
//             style={styles.backButton}
//             onPress={() => router.push('/members')}
//           >
//             <Ionicons name="arrow-back" size={24} color="#111827" />
//           </TouchableOpacity>
//           <Text style={styles.title}>Edit Member</Text>
//           <View style={{ width: 40 }} />
//         </View>

//         {/* Member Info Card */}
//         {member && (
//           <View style={styles.memberInfoCard}>
//             <View style={styles.avatar}>
//               <Text style={styles.avatarText}>
//                 {member.firstName.charAt(0)}{member.lastName.charAt(0)}
//               </Text>
//             </View>
//             <View style={styles.memberInfo}>
//               <Text style={styles.memberName}>
//                 {member.firstName} {member.lastName}
//               </Text>
//               <Text style={styles.memberEmail}>{member.email}</Text>
//               <Text style={styles.memberId}>ID: {member.id}</Text>
//             </View>
//           </View>
//         )}

//         {/* Form */}
//         <View style={styles.form}>
//           {/* First Name */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>
//               First Name <Text style={styles.required}>*</Text>
//             </Text>
//             <TextInput
//               style={[styles.input, errors.firstName && styles.inputError]}
//               value={formData.firstName}
//               onChangeText={(value) => handleInputChange('firstName', value)}
//               placeholder="Enter first name"
//               placeholderTextColor="#9CA3AF"
//             />
//             {errors.firstName && (
//               <Text style={styles.errorText}>{errors.firstName}</Text>
//             )}
//           </View>

//           {/* Last Name */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>
//               Last Name <Text style={styles.required}>*</Text>
//             </Text>
//             <TextInput
//               style={[styles.input, errors.lastName && styles.inputError]}
//               value={formData.lastName}
//               onChangeText={(value) => handleInputChange('lastName', value)}
//               placeholder="Enter last name"
//               placeholderTextColor="#9CA3AF"
//             />
//             {errors.lastName && (
//               <Text style={styles.errorText}>{errors.lastName}</Text>
//             )}
//           </View>

//           {/* Email */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>
//               Email <Text style={styles.required}>*</Text>
//             </Text>
//             <TextInput
//               style={[styles.input, errors.email && styles.inputError]}
//               value={formData.email}
//               onChangeText={(value) => handleInputChange('email', value)}
//               placeholder="Enter email address"
//               placeholderTextColor="#9CA3AF"
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//             {errors.email && (
//               <Text style={styles.errorText}>{errors.email}</Text>
//             )}
//           </View>

//           {/* Phone */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Phone Number</Text>
//             <TextInput
//               style={styles.input}
//               value={formData.phone}
//               onChangeText={(value) => handleInputChange('phone', value)}
//               placeholder="Enter phone number"
//               placeholderTextColor="#9CA3AF"
//               keyboardType="phone-pad"
//             />
//           </View>

//           {/* Membership Type */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Membership Type</Text>
//             <View style={styles.typeContainer}>
//               {(['basic', 'premium', 'vip'] as const).map((type) => (
//                 <TouchableOpacity
//                   key={type}
//                   style={[
//                     styles.typeButton,
//                     formData.membershipType === type && styles.typeButtonSelected
//                   ]}
//                   onPress={() => toggleMembershipType(type)}
//                 >
//                   <Text style={[
//                     styles.typeText,
//                     formData.membershipType === type && styles.typeTextSelected
//                   ]}>
//                     {type.charAt(0).toUpperCase() + type.slice(1)}
//                   </Text>
//                   {formData.membershipType === type && (
//                     <Ionicons name="checkmark" size={16} color="white" style={styles.typeIcon} />
//                   )}
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </View>

//           {/* Active Status */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Status</Text>
//             <View style={styles.statusContainer}>
//               <TouchableOpacity
//                 style={[
//                   styles.statusButton,
//                   formData.isActive && styles.statusButtonActive
//                 ]}
//                 onPress={() => toggleActiveStatus(true)}
//               >
//                 <Ionicons 
//                   name="checkmark-circle" 
//                   size={20} 
//                   color={formData.isActive ? '#10B981' : '#9CA3AF'} 
//                 />
//                 <Text style={[
//                   styles.statusText,
//                   formData.isActive && styles.statusTextActive
//                 ]}>
//                   Active
//                 </Text>
//               </TouchableOpacity>
              
//               <TouchableOpacity
//                 style={[
//                   styles.statusButton,
//                   !formData.isActive && styles.statusButtonActive
//                 ]}
//                 onPress={() => toggleActiveStatus(false)}
//               >
//                 <Ionicons 
//                   name="close-circle" 
//                   size={20} 
//                   color={!formData.isActive ? '#EF4444' : '#9CA3AF'} 
//                 />
//                 <Text style={[
//                   styles.statusText,
//                   !formData.isActive && styles.statusTextActive
//                 ]}>
//                   Inactive
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           {/* Action Buttons */}
//           <View style={styles.actions}>
//             <TouchableOpacity
//               style={[styles.cancelButton, saving && styles.buttonDisabled]}
//               onPress={() => router.push('/members')}
//               disabled={saving}
//             >
//               <Text style={styles.cancelButtonText}>Cancel</Text>
//             </TouchableOpacity>
            
//             <TouchableOpacity
//               style={[styles.saveButton, saving && styles.buttonDisabled]}
//               onPress={handleSubmit}
//               disabled={saving}
//             >
//               {saving ? (
//                 <ActivityIndicator color="white" size="small" />
//               ) : (
//                 <>
//                   <Ionicons name="save-outline" size={20} color="white" />
//                   <Text style={styles.saveButtonText}>Save Changes</Text>
//                 </>
//               )}
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F9FAFB',
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F9FAFB',
//   },
//   loadingText: {
//     marginTop: 12,
//     fontSize: 16,
//     color: '#6B7280',
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingBottom: 40,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingTop: 60,
//     paddingBottom: 20,
//     backgroundColor: 'white',
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   memberInfoCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     marginHorizontal: 20,
//     marginBottom: 24,
//     padding: 20,
//     borderRadius: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   avatar: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: '#E0E7FF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 16,
//   },
//   avatarText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#667eea',
//   },
//   memberInfo: {
//     flex: 1,
//   },
//   memberName: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#111827',
//     marginBottom: 4,
//   },
//   memberEmail: {
//     fontSize: 14,
//     color: '#6B7280',
//     marginBottom: 4,
//   },
//   memberId: {
//     fontSize: 12,
//     color: '#9CA3AF',
//     fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
//   },
//   form: {
//     paddingHorizontal: 20,
//   },
//   inputGroup: {
//     marginBottom: 24,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#374151',
//     marginBottom: 8,
//   },
//   required: {
//     color: '#EF4444',
//   },
//   input: {
//     backgroundColor: 'white',
//     borderWidth: 1,
//     borderColor: '#D1D5DB',
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: '#111827',
//   },
//   inputError: {
//     borderColor: '#EF4444',
//     borderWidth: 2,
//   },
//   errorText: {
//     color: '#EF4444',
//     fontSize: 12,
//     marginTop: 4,
//     marginLeft: 4,
//   },
//   typeContainer: {
//     flexDirection: 'row',
//     gap: 8,
//   },
//   typeButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#F3F4F6',
//     borderWidth: 2,
//     borderColor: '#F3F4F6',
//     borderRadius: 12,
//     paddingVertical: 14,
//     gap: 8,
//   },
//   typeButtonSelected: {
//     backgroundColor: '#667eea',
//     borderColor: '#667eea',
//   },
//   typeText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#6B7280',
//   },
//   typeTextSelected: {
//     color: 'white',
//   },
//   typeIcon: {
//     marginLeft: 4,
//   },
//   statusContainer: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   statusButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#F3F4F6',
//     borderWidth: 2,
//     borderColor: '#F3F4F6',
//     borderRadius: 12,
//     paddingVertical: 14,
//     gap: 8,
//   },
//   statusButtonActive: {
//     backgroundColor: 'white',
//     borderColor: '#D1D5DB',
//   },
//   statusText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#6B7280',
//   },
//   statusTextActive: {
//     color: '#111827',
//   },
//   actions: {
//     flexDirection: 'row',
//     gap: 12,
//     marginTop: 8,
//     marginBottom: 40,
//   },
//   cancelButton: {
//     flex: 1,
//     backgroundColor: '#F3F4F6',
//     borderRadius: 12,
//     paddingVertical: 16,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#6B7280',
//   },
//   saveButton: {
//     flex: 2,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#667eea',
//     borderRadius: 12,
//     paddingVertical: 16,
//     gap: 8,
//     shadowColor: '#667eea',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   saveButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: 'white',
//   },
//   buttonDisabled: {
//     opacity: 0.6,
//   },
// });
// app/members/edit/[id].tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import membersService from 'src/services/membreService';
import type { Member } from 'src/services/membreService';

export default function EditMemberScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [member, setMember] = useState<Member | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    membershipType: 'basic' as 'basic' | 'premium' | 'vip',
    isActive: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load member data when component mounts
  useEffect(() => {
    if (id && typeof id === 'string') {
      loadMember(id);
    }
  }, [id]);

  const loadMember = async (memberId: string) => {
    try {
      setLoading(true);
      console.log(`Loading member with ID: ${memberId}`);
      
      const memberData = await membersService.getMemberById(memberId);
      
      if (memberData) {
        setMember(memberData);
        setFormData({
          firstName: memberData.firstName,
          lastName: memberData.lastName,
          email: memberData.email,
          phone: memberData.phone || '',
          membershipType: memberData.membershipType,
          isActive: memberData.isActive,
        });
        console.log('Member data loaded successfully');
      } else {
        Alert.alert('Error', 'Member not found');
        router.push('/listpage');
      }
    } catch (error: any) {
      console.error('Error loading member:', error);
      Alert.alert('Error', 'Failed to load member data');
      router.push('/listpage');
    } finally {
      setLoading(false);
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!id || typeof id !== 'string') {
      Alert.alert('Error', 'Invalid member ID');
      return;
    }

    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors in the form');
      return;
    }

    try {
      setSaving(true);
      console.log('Updating member with data:', formData);

      // Prepare update data
      const updateData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        membershipType: formData.membershipType,
        isActive: formData.isActive,
      };

      // Call the updateMember function from your service
      const success = await membersService.updateMember(id, updateData);

      if (success) {
        Alert.alert(
          'Success',
          'Member updated successfully!',
          [
            {
              text: 'OK',
              onPress: () => router.push('/(members)/listpage')
            }
          ]
        );
      } else {
        throw new Error('Update failed');
      }
    } catch (error: any) {
      console.error('Error updating member:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to update member. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Handle input changes
  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field if it exists
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Toggle membership type
  const toggleMembershipType = (type: 'basic' | 'premium' | 'vip') => {
    setFormData(prev => ({
      ...prev,
      membershipType: type
    }));
  };

  // Toggle active status
  const toggleActiveStatus = (status: boolean) => {
    setFormData(prev => ({
      ...prev,
      isActive: status
    }));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading member data...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.push('/listpage')}
          >
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.title}>Edit Member</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Member Info Card */}
        {member && (
          <View style={styles.memberInfoCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {member.firstName.charAt(0)}{member.lastName.charAt(0)}
              </Text>
            </View>
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>
                {member.firstName} {member.lastName}
              </Text>
              <Text style={styles.memberEmail}>{member.email}</Text>
              <Text style={styles.memberId}>ID: {member.id}</Text>
            </View>
          </View>
        )}

        {/* Form */}
        <View style={styles.form}>
          {/* First Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              First Name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.firstName && styles.inputError]}
              value={formData.firstName}
              onChangeText={(value) => handleInputChange('firstName', value)}
              placeholder="Enter first name"
              placeholderTextColor="#9CA3AF"
            />
            {errors.firstName && (
              <Text style={styles.errorText}>{errors.firstName}</Text>
            )}
          </View>

          {/* Last Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Last Name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.lastName && styles.inputError]}
              value={formData.lastName}
              onChangeText={(value) => handleInputChange('lastName', value)}
              placeholder="Enter last name"
              placeholderTextColor="#9CA3AF"
            />
            {errors.lastName && (
              <Text style={styles.errorText}>{errors.lastName}</Text>
            )}
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Email <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              placeholder="Enter email address"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* Phone */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={formData.phone}
              onChangeText={(value) => handleInputChange('phone', value)}
              placeholder="Enter phone number"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
            />
          </View>

          {/* Membership Type */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Membership Type</Text>
            <View style={styles.typeContainer}>
              {(['basic', 'premium', 'vip'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.typeButton,
                    formData.membershipType === type && styles.typeButtonSelected
                  ]}
                  onPress={() => toggleMembershipType(type)}
                >
                  <Text style={[
                    styles.typeText,
                    formData.membershipType === type && styles.typeTextSelected
                  ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                  {formData.membershipType === type && (
                    <Ionicons name="checkmark" size={16} color="white" style={styles.typeIcon} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Active Status */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Status</Text>
            <View style={styles.statusContainer}>
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  formData.isActive && styles.statusButtonActive
                ]}
                onPress={() => toggleActiveStatus(true)}
              >
                <Ionicons 
                  name="checkmark-circle" 
                  size={20} 
                  color={formData.isActive ? '#10B981' : '#9CA3AF'} 
                />
                <Text style={[
                  styles.statusText,
                  formData.isActive && styles.statusTextActive
                ]}>
                  Active
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  !formData.isActive && styles.statusButtonActive
                ]}
                onPress={() => toggleActiveStatus(false)}
              >
                <Ionicons 
                  name="close-circle" 
                  size={20} 
                  color={!formData.isActive ? '#EF4444' : '#9CA3AF'} 
                />
                <Text style={[
                  styles.statusText,
                  !formData.isActive && styles.statusTextActive
                ]}>
                  Inactive
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.cancelButton, saving && styles.buttonDisabled]}
              onPress={() => router.push('/listpage')}
              disabled={saving}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.saveButton, saving && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <>
                  <Ionicons name="save-outline" size={20} color="white" />
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: 'white',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  memberInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#667eea',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  memberEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  memberId: {
    fontSize: 12,
    color: '#9CA3AF',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  form: {
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
  },
  inputError: {
    borderColor: '#EF4444',
    borderWidth: 2,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  typeButtonSelected: {
    backgroundColor: '#667eea',
    borderColor: '#667eea',
  },
  typeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  typeTextSelected: {
    color: 'white',
  },
  typeIcon: {
    marginLeft: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statusButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  statusButtonActive: {
    backgroundColor: 'white',
    borderColor: '#D1D5DB',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  statusTextActive: {
    color: '#111827',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 40,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#667eea',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});