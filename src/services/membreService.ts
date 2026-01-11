// src/services/membersService.ts
import { 
    collection, 
    doc, 
    setDoc, 
    getDoc, 
    getDocs, 
    updateDoc, 
    deleteDoc,
    query,
    where,
    orderBy,
    Timestamp,
    DocumentData
  } from 'firebase/firestore';
  import { db } from '../config/firebase';
  
  // Define Member interface
  export interface Member {
    notes: string;
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    membershipType: 'basic' | 'premium' | 'vip';
    joinDate: string;
    isActive: boolean;
    createdAt?: any;
    updatedAt?: any;
  }
  
  class MembersService {
    initializeWithSampleData() {
        throw new Error('Method not implemented.');
    }
    private membersCollection = collection(db, 'members');
  
    /**
     * CREATE - Add a new member
     */
    async createMember(memberData: Omit<Member, 'id' | 'createdAt' | 'updatedAt'>): Promise<Member> {
      try {
        // Create a new document with auto-generated ID
        const newMemberRef = doc(this.membersCollection);
        
        const member: Member = {
          id: newMemberRef.id,
          ...memberData,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        };
        
        await setDoc(newMemberRef, member);
        console.log('✅ Member created:', member.id);
        return member;
      } catch (error) {
        console.error('❌ Error creating member:', error);
        throw error;
      }
    }
  
    /**
     * READ - Get all members
     */
    async getAllMembers(): Promise<Member[]> {
      try {
        const querySnapshot = await getDocs(this.membersCollection);
        const members: Member[] = [];
        
        querySnapshot.forEach((doc) => {
          members.push({
            id: doc.id,
            ...doc.data()
          } as Member);
        });
        
        return members;
      } catch (error) {
        console.error('❌ Error getting members:', error);
        throw error;
      }
    }
  
    /**
     * READ - Get a single member by ID
     */
    async getMemberById(memberId: string): Promise<Member | null> {
      try {
        const memberRef = doc(this.membersCollection, memberId);
        const memberSnap = await getDoc(memberRef);
        
        if (memberSnap.exists()) {
          return {
            id: memberSnap.id,
            ...memberSnap.data()
          } as Member;
        } else {
          console.log('⚠️ No member found with ID:', memberId);
          return null;
        }
      } catch (error) {
        console.error('❌ Error getting member:', error);
        throw error;
      }
    }
  
    /**
     * UPDATE - Update a member
     */
    async updateMember(memberId: string, updateData: Partial<Member>): Promise<boolean> {
      try {
        const memberRef = doc(this.membersCollection, memberId);
        
        await updateDoc(memberRef, {
          ...updateData,
          updatedAt: Timestamp.now()
        });
        
        console.log('✅ Member updated:', memberId);
        return true;
      } catch (error) {
        console.error('❌ Error updating member:', error);
        throw error;
      }
    }
  
    /**
     * DELETE - Delete a member
     */
    async deleteMember(memberId: string): Promise<boolean> {
      try {
        const memberRef = doc(this.membersCollection, memberId);
        await deleteDoc(memberRef);
        
        console.log('✅ Member deleted:', memberId);
        return true;
      } catch (error) {
        console.error('❌ Error deleting member:', error);
        throw error;
      }
    }
  
    /**
     * SEARCH - Search members by email
     */
    async searchMembersByEmail(email: string): Promise<Member[]> {
      try {
        const q = query(this.membersCollection, where('email', '==', email));
        const querySnapshot = await getDocs(q);
        
        const members: Member[] = [];
        querySnapshot.forEach((doc) => {
          members.push({
            id: doc.id,
            ...doc.data()
          } as Member);
        });
        
        return members;
      } catch (error) {
        console.error('❌ Error searching members:', error);
        throw error;
      }
    }
  
    /**
     * Get active members
     */
    async getActiveMembers(): Promise<Member[]> {
      try {
        const q = query(
          this.membersCollection, 
          where('isActive', '==', true),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const members: Member[] = [];
        
        querySnapshot.forEach((doc) => {
          members.push({
            id: doc.id,
            ...doc.data()
          } as Member);
        });
        
        return members;
      } catch (error) {
        console.error('❌ Error getting active members:', error);
        throw error;
      }
    }
  }
  
  export default new MembersService();