// // app/members/[id].tsx
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   ScrollView,
//   ActivityIndicator,
//   Share,
//   Linking,
//   ImageBackground,
//   Dimensions
// } from 'react-native';
// import { useRouter, useLocalSearchParams } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import { BlurView } from 'expo-blur';
// import membersService from 'src/services/membreService';
// import type { Member } from 'src/services/membreService';

// const { width } = Dimensions.get('window');

// export default function MemberDetailsScreen() {
//   const router = useRouter();
//   const { id } = useLocalSearchParams();
//   const [member, setMember] = useState<Member | null>(null);
//   const [loading, setLoading] = useState(true);

//   // Get gradient colors based on membership type
//   const getGradientColors = (type: string) => {
//     switch (type) {
//       case 'vip':
//         return ['#8B5CF6', '#6366F1'];
//       case 'premium':
//         return ['#3B82F6', '#1D4ED8'];
//       default:
//         return ['#667eea', '#764ba2'];
//     }
//   };

//   // Get status color
//   const getStatusColor = (isActive: boolean) => {
//     return isActive ? '#10B981' : '#EF4444';
//   };

//   // Get membership type color
//   const getMembershipColor = (type: string) => {
//     switch (type) {
//       case 'vip': return '#8B5CF6';
//       case 'premium': return '#3B82F6';
//       default: return '#10B981';
//     }
//   };

//   useEffect(() => {
//     if (id && typeof id === 'string') {
//       loadMember(id);
//     }
//   }, [id]);

//   const loadMember = async (memberId: string) => {
//     try {
//       setLoading(true);
//       console.log(`Loading member details for ID: ${memberId}`);
      
//       const memberData = await membersService.getMemberById(memberId);
      
//       if (memberData) {
//         setMember(memberData);
//       } else {
//         Alert.alert('Error', 'Member not found');
//         router.back();
//       }
//     } catch (error: any) {
//       console.error('Error loading member:', error);
//       Alert.alert('Error', 'Failed to load member data');
//       router.back();
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEdit = () => {
//     if (member?.id) {
//       router.push(`/edit/${member.id}`);
//     }
//   };

//   const handleDelete = () => {
//     if (!member?.id) return;

//     Alert.alert(
//       'Delete Member',
//       `Are you sure you want to delete ${member.firstName} ${member.lastName}?`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await membersService.deleteMember(member.id!);
//               Alert.alert('Success', 'Member deleted successfully');
//               router.push('/members/listpage');
//             } catch (error) {
//               console.error('Error deleting member:', error);
//               Alert.alert('Error', 'Failed to delete member');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const handleCall = () => {
//     if (member?.phone) {
//       Linking.openURL(`tel:${member.phone}`);
//     } else {
//       Alert.alert('No Phone', 'This member has no phone number saved');
//     }
//   };

//   const handleEmail = () => {
//     if (member?.email) {
//       Linking.openURL(`mailto:${member.email}`);
//     }
//   };

//   const handleShare = async () => {
//     if (!member) return;

//     try {
//       await Share.share({
//         message: `Member: ${member.firstName} ${member.lastName}\nEmail: ${member.email}\nPhone: ${member.phone || 'N/A'}\nStatus: ${member.isActive ? 'Active' : 'Inactive'}`,
//         title: 'Member Details'
//       });
//     } catch (error) {
//       console.error('Error sharing:', error);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#667eea" />
//         <Text style={styles.loadingText}>Loading member details...</Text>
//       </View>
//     );
//   }

//   if (!member) {
//     return (
//       <View style={styles.errorContainer}>
//         <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
//         <Text style={styles.errorText}>Member not found</Text>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.back()}
//         >
//           <Text style={styles.backButtonText}>Go Back</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       {/* Animated Header */}
//       <LinearGradient
//         colors={getGradientColors(member.membershipType)}
//         style={styles.headerGradient}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 1 }}
//       >
//         <View style={styles.headerPattern}>
//         {/* Your content */}
//         </View>
//           <View style={styles.headerContent}>
//             {/* Back Button */}
//             <TouchableOpacity
//               style={styles.backButtonHeader}
//               onPress={() => router.back()}
//             >
//               <Ionicons name="arrow-back" size={24} color="white" />
//             </TouchableOpacity>

//             {/* Profile Section */}
//             <View style={styles.profileSection}>
//               <View style={styles.avatarContainer}>
//                 <LinearGradient
//                   colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
//                   style={styles.avatarGradient}
//                 >
//                   <Text style={styles.avatarText}>
//                     {member.firstName.charAt(0)}{member.lastName.charAt(0)}
//                   </Text>
//                 </LinearGradient>
//                 {member.isActive && (
//                   <View style={styles.onlineIndicator} />
//                 )}
//               </View>

//               <Text style={styles.memberName}>
//                 {member.firstName} {member.lastName}
//               </Text>
//               <Text style={styles.memberEmail}>{member.email}</Text>

//               {/* Status Badges */}
//               <View style={styles.badgesContainer}>
//                 <View style={[styles.statusBadge, { backgroundColor: getStatusColor(member.isActive) }]}>
//                   <Ionicons 
//                     name={member.isActive ? "checkmark-circle" : "close-circle"} 
//                     size={16} 
//                     color="white" 
//                   />
//                   <Text style={styles.statusText}>
//                     {member.isActive ? 'Active' : 'Inactive'}
//                   </Text>
//                 </View>
//                 <View style={[styles.membershipBadge, { backgroundColor: getMembershipColor(member.membershipType) }]}>
//                   <Ionicons 
//                     name="star" 
//                     size={16} 
//                     color="white" 
//                   />
//                   <Text style={styles.membershipText}>
//                     {member.membershipType.toUpperCase()}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           </View>
        
//       </LinearGradient>

//       {/* Quick Actions */}
//       <View style={styles.quickActionsContainer}>
//         <BlurView intensity={80} tint="light" style={styles.quickActions}>
//           <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
//             <LinearGradient
//               colors={['#3B82F6', '#1D4ED8']}
//               style={styles.actionIconContainer}
//             >
//               <Ionicons name="call" size={20} color="white" />
//             </LinearGradient>
//             <Text style={styles.actionText}>Call</Text>
//           </TouchableOpacity>
          
//           <TouchableOpacity style={styles.actionButton} onPress={handleEmail}>
//             <LinearGradient
//               colors={['#8B5CF6', '#7C3AED']}
//               style={styles.actionIconContainer}
//             >
//               <Ionicons name="mail" size={20} color="white" />
//             </LinearGradient>
//             <Text style={styles.actionText}>Email</Text>
//           </TouchableOpacity>
          
//           <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
//             <LinearGradient
//               colors={['#10B981', '#059669']}
//               style={styles.actionIconContainer}
//             >
//               <Ionicons name="share-social" size={20} color="white" />
//             </LinearGradient>
//             <Text style={styles.actionText}>Share</Text>
//           </TouchableOpacity>
          
//           <TouchableOpacity style={styles.actionButton} onPress={handleEdit}>
//             <LinearGradient
//               colors={['#F59E0B', '#D97706']}
//               style={styles.actionIconContainer}
//             >
//               <Ionicons name="create-outline" size={20} color="white" />
//             </LinearGradient>
//             <Text style={styles.actionText}>Edit</Text>
//           </TouchableOpacity>
//         </BlurView>
//       </View>

//       {/* Member Info Cards */}
//       <ScrollView 
//         style={styles.scrollView}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         {/* Personal Info Card */}
//         <View style={styles.card}>
//           <View style={styles.cardHeader}>
//             <Ionicons name="person-circle-outline" size={24} color="#667eea" />
//             <Text style={styles.cardTitle}>Personal Information</Text>
//           </View>
          
//           <View style={styles.infoGrid}>
//             <View style={styles.infoItem}>
//               <Text style={styles.infoLabel}>Full Name</Text>
//               <Text style={styles.infoValue}>
//                 {member.firstName} {member.lastName}
//               </Text>
//             </View>
            
//             <View style={styles.infoItem}>
//               <Text style={styles.infoLabel}>Email Address</Text>
//               <Text style={styles.infoValue}>{member.email}</Text>
//             </View>
            
//             <View style={styles.infoItem}>
//               <Text style={styles.infoLabel}>Phone Number</Text>
//               <Text style={styles.infoValue}>
//                 {member.phone || 'Not provided'}
//               </Text>
//             </View>
            
//             <View style={styles.infoItem}>
//               <Text style={styles.infoLabel}>Join Date</Text>
//               <Text style={styles.infoValue}>
//                 {formatDate(member.joinDate)}
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* Membership Card */}
//         <View style={styles.card}>
//           <View style={styles.cardHeader}>
//             <Ionicons name="card-outline" size={24} color="#8B5CF6" />
//             <Text style={styles.cardTitle}>Membership Details</Text>
//           </View>
          
//           <View style={styles.membershipDetails}>
//             <LinearGradient
//               colors={getGradientColors(member.membershipType)}
//               style={styles.membershipCard}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//             >
//               <View style={styles.membershipCardContent}>
//                 <View>
//                   <Text style={styles.membershipType}>
//                     {member.membershipType.charAt(0).toUpperCase() + member.membershipType.slice(1)} Membership
//                   </Text>
//                   <Text style={styles.membershipId}>ID: {member.id}</Text>
//                 </View>
//                 <Ionicons name="card" size={32} color="rgba(255,255,255,0.8)" />
//               </View>
//             </LinearGradient>
            
//             <View style={styles.statsGrid}>
//               <View style={styles.statItem}>
//                 <Text style={styles.statValue}>
//                   {member.isActive ? 'Active' : 'Inactive'}
//                 </Text>
//                 <Text style={styles.statLabel}>Status</Text>
//               </View>
//               <View style={styles.statDivider} />
//               <View style={styles.statItem}>
//                 <Text style={styles.statValue}>
//                   {member.membershipType === 'vip' ? '⭐ VIP' :
//                    member.membershipType === 'premium' ? '✨ Premium' : '👍 Basic'}
//                 </Text>
//                 <Text style={styles.statLabel}>Tier</Text>
//               </View>
//             </View>
//           </View>
//         </View>

//         {/* Notes Card (Optional) */}
//         <View style={styles.card}>
//           <View style={styles.cardHeader}>
//             <Ionicons name="document-text-outline" size={24} color="#10B981" />
//             <Text style={styles.cardTitle}>Additional Notes</Text>
//           </View>
//           <View style={styles.notesContainer}>
//             <Text style={styles.notesText}>
//               {member.notes || 'No additional notes for this member.'}
//             </Text>
//           </View>
//         </View>

//         {/* Action Buttons */}
//         <View style={styles.bottomActions}>
//           <TouchableOpacity
//             style={styles.editButton}
//             onPress={handleEdit}
//           >
//             <LinearGradient
//               colors={['#667eea', '#764ba2']}
//               style={styles.editButtonGradient}
              
//             >
//               <Ionicons name="create-outline" size={20} color="white" />
//               <Text style={styles.editButtonText}>Edit Profile</Text>
//             </LinearGradient>
//           </TouchableOpacity>
          
//           <TouchableOpacity
//             style={styles.deleteButton}
//             onPress={handleDelete}
//           >
//             <View style={styles.deleteButtonInner}>
//               <Ionicons name="trash-outline" size={20} color="white" />
//               <Text style={styles.deleteButtonText}>Delete Member</Text>
//             </View>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </View>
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
//   errorContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#F9FAFB',
//   },
//   errorText: {
//     fontSize: 18,
//     color: '#EF4444',
//     marginTop: 16,
//     marginBottom: 24,
//     fontWeight: '600',
//   },
//   backButton: {
//     backgroundColor: '#3B82F6',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//     shadowColor: '#3B82F6',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   backButtonText: {
//     color: 'white',
//     fontWeight: '600',
//     fontSize: 16,
//   },
//   headerGradient: {
//     height: 280,
//     borderBottomLeftRadius: 30,
//     borderBottomRightRadius: 30,
//     overflow: 'hidden',
//   },
//   headerPattern: {
//     flex: 1,
//   },
//   headerContent: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 60,
//   },
//   backButtonHeader: {
//     position: 'absolute',
//     top: 60,
//     left: 20,
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     backgroundColor: 'rgba(255,255,255,0.2)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 10,
//   },
//   profileSection: {
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   avatarContainer: {
//     position: 'relative',
//     marginBottom: 16,
//   },
//   avatarGradient: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 4,
//     borderColor: 'rgba(255,255,255,0.3)',
//   },
//   avatarText: {
//     fontSize: 36,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   onlineIndicator: {
//     position: 'absolute',
//     bottom: 6,
//     right: 6,
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     backgroundColor: '#10B981',
//     borderWidth: 3,
//     borderColor: 'white',
//   },
//   memberName: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   memberEmail: {
//     fontSize: 16,
//     color: 'rgba(255,255,255,0.9)',
//     marginBottom: 20,
//   },
//   badgesContainer: {
//     flexDirection: 'row',
//     gap: 10,
//   },
//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 20,
//     gap: 6,
//   },
//   membershipBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 20,
//     gap: 6,
//   },
//   statusText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   membershipText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   quickActionsContainer: {
//     marginTop: -30,
//     paddingHorizontal: 20,
//     marginBottom: 20,
//   },
//   quickActions: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     backgroundColor: 'rgba(255,255,255,0.9)',
//     borderRadius: 20,
//     padding: 16,
//     overflow: 'hidden',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.1,
//     shadowRadius: 20,
//     elevation: 10,
//   },
//   actionButton: {
//     alignItems: 'center',
//     gap: 8,
//   },
//   actionIconContainer: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   actionText: {
//     fontSize: 12,
//     color: '#374151',
//     fontWeight: '600',
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingHorizontal: 20,
//     paddingBottom: 40,
//   },
//   card: {
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 20,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//     elevation: 3,
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     marginBottom: 20,
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#111827',
//   },
//   infoGrid: {
//     gap: 16,
//   },
//   infoItem: {
//     borderBottomWidth: 1,
//     borderBottomColor: '#F3F4F6',
//     paddingBottom: 16,
//   },
//   infoLabel: {
//     fontSize: 14,
//     color: '#6B7280',
//     fontWeight: '500',
//     marginBottom: 4,
//   },
//   infoValue: {
//     fontSize: 16,
//     color: '#111827',
//     fontWeight: '600',
//   },
//   membershipDetails: {
//     gap: 20,
//   },
//   membershipCard: {
//     borderRadius: 16,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     elevation: 6,
//   },
//   membershipCardContent: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   membershipType: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 4,
//   },
//   membershipId: {
//     fontSize: 12,
//     color: 'rgba(255,255,255,0.8)',
//     fontFamily: 'monospace',
//   },
//   statsGrid: {
//     flexDirection: 'row',
//     backgroundColor: '#F9FAFB',
//     borderRadius: 12,
//     padding: 16,
//   },
//   statItem: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   statValue: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 4,
//   },
//   statLabel: {
//     fontSize: 12,
//     color: '#6B7280',
//     textTransform: 'uppercase',
//     letterSpacing: 0.5,
//   },
//   statDivider: {
//     width: 1,
//     height: '100%',
//     backgroundColor: '#E5E7EB',
//   },
//   notesContainer: {
//     backgroundColor: '#F9FAFB',
//     borderRadius: 12,
//     padding: 16,
//   },
//   notesText: {
//     fontSize: 14,
//     color: '#6B7280',
//     lineHeight: 22,
//   },
//   bottomActions: {
//     gap: 12,
//     marginTop: 10,
//   },
//   editButton: {
//     borderRadius: 14,
//     overflow: 'hidden',
//     shadowColor: '#667eea',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   editButtonGradient: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 16,
//     gap: 10,
//   },
//   editButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   deleteButton: {
//     backgroundColor: '#EF4444',
//     borderRadius: 14,
//     paddingVertical: 16,
//     alignItems: 'center',
//     shadowColor: '#EF4444',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   deleteButtonInner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },
//   deleteButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   memberId: {
//     fontFamily: 'monospace',
//     fontSize: 12,
//     color: '#9CA3AF',
//   },
// });

// app/members/[id].tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  Share,
  Linking,
  Dimensions,
  Modal,
  Animated
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import membersService from 'src/services/membreService';
import type { Member } from 'src/services/membreService';

const { width } = Dimensions.get('window');

// Delete Confirmation Modal Component
const DeleteConfirmationModal = ({ 
  visible, 
  onClose, 
  onConfirm, 
  member, 
  isLoading 
}: { 
  visible: boolean; 
  onClose: () => void; 
  onConfirm: () => void; 
  member: Member | null; 
  isLoading: boolean;
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View style={styles.modalContainer}>
          {/* Warning Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconBackground}>
              <Ionicons name="warning-outline" size={32} color="#EF4444" />
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Delete Member</Text>

          {/* Message */}
          <Text style={styles.message}>
            Are you sure you want to delete
            {member && (
              <Text style={styles.memberName}> "{member.firstName} {member.lastName}"</Text>
            )}?
          </Text>

          {/* Warning Message */}
          <View style={styles.warningBox}>
            <Ionicons name="alert-circle" size={16} color="#F59E0B" />
            <Text style={styles.warningText}>
              This action cannot be undone
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={isLoading}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.deleteButton]}
              onPress={onConfirm}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <>
                  <Ionicons name="trash-outline" size={16} color="white" />
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

// BlurView replacement for Android
const BlurViewComponent = ({ children, intensity = 80, tint = 'light', style }: any) => {
  const opacity = intensity / 100;
  
  return (
    <View style={[
      style,
      {
        backgroundColor: tint === 'light' 
          ? `rgba(255, 255, 255, ${opacity * 0.9})`
          : `rgba(0, 0, 0, ${opacity * 0.9})`,
      }
    ]}>
      {children}
    </View>
  );
};

export default function MemberDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Get gradient colors based on membership type
  const getGradientColors = (type: string) => {
    switch (type) {
      case 'vip':
        return ['#8B5CF6', '#6366F1'];
      case 'premium':
        return ['#3B82F6', '#1D4ED8'];
      default:
        return ['#667eea', '#764ba2'];
    }
  };

  // Get status color
  const getStatusColor = (isActive: boolean) => {
    return isActive ? '#10B981' : '#EF4444';
  };

  // Get membership type color
  const getMembershipColor = (type: string) => {
    switch (type) {
      case 'vip': return '#8B5CF6';
      case 'premium': return '#3B82F6';
      default: return '#10B981';
    }
  };

  useEffect(() => {
    if (id && typeof id === 'string') {
      loadMember(id);
    }
  }, [id]);

  const loadMember = async (memberId: string) => {
    try {
      setLoading(true);
      console.log(`Loading member details for ID: ${memberId}`);
      
      const memberData = await membersService.getMemberById(memberId);
      
      if (memberData) {
        setMember(memberData);
      } else {
        Alert.alert('Error', 'Member not found');
        router.back();
      }
    } catch (error: any) {
      console.error('Error loading member:', error);
      Alert.alert('Error', 'Failed to load member data');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    if (member?.id) {
      router.push(`/(members)/edit/${member.id}`);
    }
  };

  const handleDelete = () => {
    if (!member?.id) return;
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (!member?.id) return;

    try {
      setIsDeleting(true);
      
      await membersService.deleteMember(member.id);
      
      Alert.alert(
        'Success',
        `${member.firstName} ${member.lastName} has been deleted`,
        [
          {
            text: 'OK',
            onPress: () => {
              router.push('/members/listpage');
            }
          }
        ]
      );
      
    } catch (error) {
      console.error('Failed to delete member:', error);
      Alert.alert('Error', 'Failed to delete member. Please try again.');
    } finally {
      setIsDeleting(false);
      setDeleteModalVisible(false);
    }
  };

  const handleCall = () => {
    if (member?.phone) {
      Linking.openURL(`tel:${member.phone}`);
    } else {
      Alert.alert('No Phone', 'This member has no phone number saved');
    }
  };

  const handleEmail = () => {
    if (member?.email) {
      Linking.openURL(`mailto:${member.email}`);
    }
  };

  const handleShare = async () => {
    if (!member) return;

    try {
      await Share.share({
        message: `Member: ${member.firstName} ${member.lastName}\nEmail: ${member.email}\nPhone: ${member.phone || 'N/A'}\nStatus: ${member.isActive ? 'Active' : 'Inactive'}\nMembership: ${member.membershipType}`,
        title: 'Member Details'
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Unknown date';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading member details...</Text>
      </View>
    );
  }

  if (!member) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#EF4444" />
        <Text style={styles.errorText}>Member not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Animated Header */}
      <LinearGradient
        colors={getGradientColors(member.membershipType)}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButtonHeader}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>

          {/* Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>
                  {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                </Text>
              </LinearGradient>
              {member.isActive && (
                <View style={styles.onlineIndicator} />
              )}
            </View>

            <Text style={styles.memberName}>
              {member.firstName} {member.lastName}
            </Text>
            <Text style={styles.memberEmail}>{member.email}</Text>

            {/* Status Badges */}
            <View style={styles.badgesContainer}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(member.isActive) }]}>
                <Ionicons 
                  name={member.isActive ? "checkmark-circle" : "close-circle"} 
                  size={16} 
                  color="white" 
                />
                <Text style={styles.statusText}>
                  {member.isActive ? 'Active' : 'Inactive'}
                </Text>
              </View>
              <View style={[styles.membershipBadge, { backgroundColor: getMembershipColor(member.membershipType) }]}>
                <Ionicons 
                  name="star" 
                  size={16} 
                  color="white" 
                />
                <Text style={styles.membershipText}>
                  {member.membershipType.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <BlurViewComponent
          intensity={80}
          tint="light"
          style={styles.quickActions}
        >
          <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
            <LinearGradient
              colors={['#3B82F6', '#1D4ED8']}
              style={styles.actionIconContainer}
            >
              <Ionicons name="call" size={20} color="white" />
            </LinearGradient>
            <Text style={styles.actionText}>Call</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleEmail}>
            <LinearGradient
              colors={['#8B5CF6', '#7C3AED']}
              style={styles.actionIconContainer}
            >
              <Ionicons name="mail" size={20} color="white" />
            </LinearGradient>
            <Text style={styles.actionText}>Email</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <LinearGradient
              colors={['#10B981', '#059669']}
              style={styles.actionIconContainer}
            >
              <Ionicons name="share-social" size={20} color="white" />
            </LinearGradient>
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleEdit}>
            <LinearGradient
              colors={['#F59E0B', '#D97706']}
              style={styles.actionIconContainer}
            >
              <Ionicons name="create-outline" size={20} color="white" />
            </LinearGradient>
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>
        </BlurViewComponent>
      </View>

      {/* Member Info Cards */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Personal Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="person-circle-outline" size={24} color="#667eea" />
            <Text style={styles.cardTitle}>Personal Information</Text>
          </View>
          
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Full Name</Text>
              <Text style={styles.infoValue}>
                {member.firstName} {member.lastName}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValue}>{member.email}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Phone Number</Text>
              <Text style={styles.infoValue}>
                {member.phone || 'Not provided'}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Join Date</Text>
              <Text style={styles.infoValue}>
                {formatDate(member.joinDate)}
              </Text>
            </View>
          </View>
        </View>

        {/* Membership Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="card-outline" size={24} color="#8B5CF6" />
            <Text style={styles.cardTitle}>Membership Details</Text>
          </View>
          
          <View style={styles.membershipDetails}>
            <LinearGradient
              colors={getGradientColors(member.membershipType)}
              style={styles.membershipCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.membershipCardContent}>
                <View>
                  <Text style={styles.membershipType}>
                    {member.membershipType.charAt(0).toUpperCase() + member.membershipType.slice(1)} Membership
                  </Text>
                  <Text style={styles.membershipId}>ID: {member.id}</Text>
                </View>
                <Ionicons name="card" size={32} color="rgba(255,255,255,0.8)" />
              </View>
            </LinearGradient>
            
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {member.isActive ? 'Active' : 'Inactive'}
                </Text>
                <Text style={styles.statLabel}>Status</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {member.membershipType === 'vip' ? '⭐ VIP' :
                   member.membershipType === 'premium' ? '✨ Premium' : '👍 Basic'}
                </Text>
                <Text style={styles.statLabel}>Tier</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Notes Card (Optional) */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="document-text-outline" size={24} color="#10B981" />
            <Text style={styles.cardTitle}>Additional Notes</Text>
          </View>
          <View style={styles.notesContainer}>
            <Text style={styles.notesText}>
              {member.notes || 'No additional notes for this member.'}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={handleEdit}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.editButtonGradient}
            >
              <Ionicons name="create-outline" size={20} color="white" />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <View style={styles.deleteButtonInner}>
                <Ionicons name="trash-outline" size={20} color="white" />
                <Text style={styles.deleteButtonText}>Delete Member</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={confirmDelete}
        member={member}
        isLoading={isDeleting}
      />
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
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  errorText: {
    fontSize: 18,
    color: '#EF4444',
    marginTop: 16,
    marginBottom: 24,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  backButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  headerGradient: {
    height: 280,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },
  headerContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  backButtonHeader: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10B981',
    borderWidth: 3,
    borderColor: 'white',
  },
  memberName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  memberEmail: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 20,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  membershipText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  quickActionsContainer: {
    marginTop: -30,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 20,
    padding: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  actionButton: {
    alignItems: 'center',
    gap: 8,
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  infoGrid: {
    gap: 16,
  },
  infoItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 16,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
  },
  membershipDetails: {
    gap: 20,
  },
  membershipCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  membershipCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  membershipType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  membershipId: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontFamily: 'monospace',
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  notesContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
  },
  notesText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
  },
  bottomActions: {
    gap: 12,
    marginTop: 10,
  },
  editButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  editButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  deleteButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  memberId: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#9CA3AF',
  },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 20,
  },
  iconContainer: {
    marginBottom: 16,
  },
  iconBackground: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  memberName: {
    fontWeight: 'bold',
    color: '#111827',
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 24,
    gap: 8,
    width: '100%',
  },
  warningText: {
    color: '#92400E',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  deleteButtonModal: {
    backgroundColor: '#EF4444',
  },
  deleteButtonTextModal: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});