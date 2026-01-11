// app/members/index.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  Modal,
  Animated
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import membersService from 'src/services/membreService';
import type { Member } from 'src/services/membreService';

// Import the Header component - adjust the path as needed
import Header from 'components/Header';

// Delete Confirmation Modal Component (keep this)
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

export default function MembersListScreen() {
  const router = useRouter();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Delete Modal State
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletedMembers, setDeletedMembers] = useState<string[]>([]);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      setLoading(true);
      const allMembers = await membersService.getAllMembers();
      setMembers(allMembers);
    } catch (error: any) {
      console.error('Failed to load members:', error);
      Alert.alert('Error', 'Failed to load members');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadMembers();
  };

  const handleAddMember = () => {
    router.push('/(members)/add');
  };

  const handleMemberPress = (memberId: string) => {
    router.push(`/(members)/${memberId}`);
  };

  const handleEditMember = (memberId: string, e: any) => {
    e.stopPropagation();
    router.push(`/(members)/edit/${memberId}`);
  };

  const showDeleteConfirmation = (member: Member, e: any) => {
    e.stopPropagation();
    setMemberToDelete(member);
    setDeleteModalVisible(true);
  };

  const handleDeleteMember = async () => {
    if (!memberToDelete?.id) return;

    try {
      setIsDeleting(true);
      
      // Call delete service
      await membersService.deleteMember(memberToDelete.id);
      
      // Add to deleted members list (for undo)
      setDeletedMembers(prev => [...prev, memberToDelete.id!]);
      
      // Remove from local state
      setMembers(prev => prev.filter(m => m.id !== memberToDelete.id));
      
      // Show success message with undo option
      setTimeout(() => {
        Alert.alert(
          'Success',
          `${memberToDelete.firstName} ${memberToDelete.lastName} has been deleted`,
          [
            { 
              text: 'OK', 
              onPress: () => {
                // Remove from deleted list after timeout
                setTimeout(() => {
                  setDeletedMembers(prev => prev.filter(id => id !== memberToDelete.id));
                }, 5000);
              }
            },
            {
              text: 'Undo',
              onPress: async () => {
                try {
                  // Re-add the member (you'll need an undo function in your service)
                  // For now, just reload the list
                  loadMembers();
                } catch (error) {
                  console.error('Failed to undo delete:', error);
                }
              },
              style: 'cancel'
            }
          ]
        );
      }, 300);
      
    } catch (error) {
      console.error('Failed to delete member:', error);
      Alert.alert('Error', 'Failed to delete member. Please try again.');
    } finally {
      setIsDeleting(false);
      setDeleteModalVisible(false);
      setMemberToDelete(null);
    }
  };

  const filteredMembers = members.filter(member =>
    member.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderMemberItem = ({ item }: { item: Member }) => {
    const isDeletingThis = deletedMembers.includes(item.id!);
    
    return (
      <Animated.View style={[
        styles.memberCard,
        isDeletingThis && styles.deletingCard
      ]}>
        <TouchableOpacity
          style={styles.memberCardContent}
          onPress={() => handleMemberPress(item.id!)}
          activeOpacity={0.7}
          disabled={isDeletingThis}
        >
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {item.firstName.charAt(0)}{item.lastName.charAt(0)}
            </Text>
            <View style={[
              styles.statusBadge,
              { backgroundColor: item.isActive ? '#10B981' : '#EF4444' }
            ]} />
          </View>
          
          <View style={styles.memberInfo}>
            <Text style={[
              styles.memberName,
              isDeletingThis && styles.deletingText
            ]}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={[
              styles.memberEmail,
              isDeletingThis && styles.deletingText
            ]}>
              {item.email}
            </Text>
            <View style={styles.memberMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="card" size={12} color="#6B7280" />
                <Text style={[
                  styles.metaText,
                  isDeletingThis && styles.deletingText
                ]}>
                  {item.membershipType}
                </Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="call" size={12} color="#6B7280" />
                <Text style={[
                  styles.metaText,
                  isDeletingThis && styles.deletingText
                ]}>
                  {item.phone || 'No phone'}
                </Text>
              </View>
            </View>
          </View>
          
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionButton, isDeletingThis && styles.buttonDisabled]}
              onPress={(e) => handleEditMember(item.id!, e)}
              disabled={isDeletingThis}
            >
              <Ionicons name="create-outline" size={20} color="#3B82F6" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, isDeletingThis && styles.buttonDisabled]}
              onPress={(e) => showDeleteConfirmation(item, e)}
              disabled={isDeletingThis}
            >
              {isDeletingThis ? (
                <ActivityIndicator size="small" color="#EF4444" />
              ) : (
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              )}
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Loading members...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Use the Header component */}
      <Header
        title="Members"
        subtitle={`${members.length} member${members.length !== 1 ? 's' : ''} total`}
        showBackButton={false}
        showAddButton={true}
        onAddPress={handleAddMember}
        gradientColors={['#667eea', '#764ba2']}
      />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search members..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9CA3AF"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {members.filter(m => m.isActive).length}
          </Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {members.filter(m => m.membershipType === 'premium').length}
          </Text>
          <Text style={styles.statLabel}>Premium</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {members.filter(m => m.membershipType === 'vip').length}
          </Text>
          <Text style={styles.statLabel}>VIP</Text>
        </View>
      </View>

      {/* Members List */}
      {filteredMembers.length === 0 ? (
        <View style={styles.emptyState}>
          {searchQuery ? (
            <>
              <Ionicons name="search" size={64} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No matches found</Text>
              <Text style={styles.emptyText}>
                No members match "{searchQuery}"
              </Text>
              <TouchableOpacity
                style={styles.clearSearchButton}
                onPress={() => setSearchQuery('')}
              >
                <Text style={styles.clearSearchText}>Clear search</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Ionicons name="people-outline" size={64} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No members yet</Text>
              <Text style={styles.emptyText}>
                Add your first member to get started
              </Text>
              <TouchableOpacity
                style={styles.addFirstButton}
                onPress={handleAddMember}
              >
                <Ionicons name="add" size={20} color="white" />
                <Text style={styles.addFirstButtonText}>Add First Member</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      ) : (
        <FlatList
          data={filteredMembers}
          renderItem={renderMemberItem}
          keyExtractor={(item) => item.id!}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={['#667eea']}
              tintColor="#667eea"
            />
          }
          ListFooterComponent={
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Showing {filteredMembers.length} of {members.length} members
              </Text>
            </View>
          }
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        visible={deleteModalVisible}
        onClose={() => {
          setDeleteModalVisible(false);
          setMemberToDelete(null);
        }}
        onConfirm={handleDeleteMember}
        member={memberToDelete}
        isLoading={isDeleting}
      />
    </View>
  );
}

// REMOVE the old header styles and update container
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
  // REMOVE these old header styles:
  // header: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   paddingHorizontal: 20,
  //   paddingBottom: 16,
  // },
  // title: {
  //   fontSize: 32,
  //   fontWeight: 'bold',
  //   color: '#111827',
  // },
  // subtitle: {
  //   fontSize: 14,
  //   color: '#6B7280',
  //   marginTop: 4,
  // },
  // addButton: {
  //   width: 48,
  //   height: 48,
  //   borderRadius: 24,
  //   backgroundColor: '#667eea',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   shadowColor: '#667eea',
  //   shadowOffset: { width: 0, height: 4 },
  //   shadowOpacity: 0.3,
  //   shadowRadius: 8,
  //   elevation: 6,
  // },
  
  // Keep the rest of your styles...
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 20, // Add some margin top
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#111827',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 24,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: '#F3F4F6',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  memberCard: {
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  memberCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  deletingCard: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatarText: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0E7FF',
    color: '#667eea',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 50,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'white',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  memberEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  deletingText: {
    color: '#9CA3AF',
  },
  memberMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  clearSearchButton: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  clearSearchText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  addFirstButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#667eea',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  addFirstButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    paddingTop: 16,
    paddingBottom: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  
  // Modal Styles (keep these)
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
  deleteButton: {
    backgroundColor: '#EF4444',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});