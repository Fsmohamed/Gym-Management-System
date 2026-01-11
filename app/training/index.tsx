// // app/training/index.tsx - Training Programs List Screen
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
//   ActivityIndicator,
//   FlatList,
//   RefreshControl,
//   Modal,
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import Header from 'components/Header';
// import trainingService, { TrainingProgram } from 'src/services/TrainingService';

// export default function TrainingProgramsScreen() {
//   const router = useRouter();
//   const [programs, setPrograms] = useState<TrainingProgram[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [showAddTemplateModal, setShowAddTemplateModal] = useState(false);
//   const [addingTemplates, setAddingTemplates] = useState(false);

//   // Load programs
//   const loadPrograms = async () => {
//     try {
//       const allPrograms = await trainingService.getAllPrograms();
//       setPrograms(allPrograms);
//     } catch (error) {
//       console.error('Error loading programs:', error);
//       Alert.alert('Error', 'Failed to load training programs');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     loadPrograms();
//   }, []);

//   const onRefresh = () => {
//     setRefreshing(true);
//     loadPrograms();
//   };

//   // Delete program
//   const handleDeleteProgram = async (id: string, name: string) => {
//     Alert.alert(
//       'Delete Program',
//       `Are you sure you want to delete "${name}"?`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const success = await trainingService.deleteProgram(id);
//               if (success) {
//                 setPrograms(programs.filter(program => program.id !== id));
//                 Alert.alert('Success', 'Program deleted successfully');
//               }
//             } catch (error) {
//               console.error('Error deleting program:', error);
//               Alert.alert('Error', 'Failed to delete program');
//             }
//           },
//         },
//       ]
//     );
//   };

//   // Toggle program active status
//   const handleToggleActive = async (id: string, currentStatus: boolean) => {
//     try {
//       const success = await trainingService.toggleProgramActive(id);
//       if (success) {
//         setPrograms(programs.map(program => 
//           program.id === id ? { ...program, isActive: !currentStatus } : program
//         ));
//       }
//     } catch (error) {
//       console.error('Error toggling program:', error);
//       Alert.alert('Error', 'Failed to update program status');
//     }
//   };

//   // Add 3 random programs
//   const addRandomPrograms = async () => {
//     setAddingTemplates(true);
//     try {
//       const randomPrograms = [
//         {
//           name: 'Strength Builder Pro',
//           description: 'Focus on building maximum strength with compound movements',
//           difficulty: 'intermediate',
//           duration: 8,
//           daysPerWeek: 4,
//           isActive: true,
//           workoutDays: [
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Heavy Upper',
//               focus: 'Chest, Back',
//               duration: 75,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Bench Press', muscleGroup: 'Chest', sets: 5, reps: 5, restTime: 120 },
//                 { id: trainingService.generateExerciseId(), name: 'Bent Over Rows', muscleGroup: 'Back', sets: 5, reps: 5, restTime: 120 },
//                 { id: trainingService.generateExerciseId(), name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 4, reps: 6, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Pull-ups', muscleGroup: 'Back', sets: 3, reps: 8, restTime: 90 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Heavy Lower',
//               focus: 'Legs',
//               duration: 80,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Squats', muscleGroup: 'Quads', sets: 5, reps: 5, restTime: 150 },
//                 { id: trainingService.generateExerciseId(), name: 'Deadlifts', muscleGroup: 'Back', sets: 3, reps: 5, restTime: 180 },
//                 { id: trainingService.generateExerciseId(), name: 'Leg Press', muscleGroup: 'Quads', sets: 4, reps: 8, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Calf Raises', muscleGroup: 'Calves', sets: 4, reps: 15, restTime: 60 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Accessory Upper',
//               focus: 'Shoulders, Arms',
//               duration: 65,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Dumbbell Press', muscleGroup: 'Shoulders', sets: 4, reps: 10, restTime: 75 },
//                 { id: trainingService.generateExerciseId(), name: 'Lat Pulldowns', muscleGroup: 'Back', sets: 4, reps: 10, restTime: 75 },
//                 { id: trainingService.generateExerciseId(), name: 'Bicep Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Tricep Pushdowns', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//               ]
//             },
//           ]
//         },
//         {
//           name: 'Hypertrophy Focus',
//           description: 'Muscle building program with volume and time under tension',
//           difficulty: 'advanced',
//           duration: 12,
//           daysPerWeek: 5,
//           isActive: true,
//           workoutDays: [
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Chest & Triceps',
//               focus: 'Chest',
//               duration: 70,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Incline Bench Press', muscleGroup: 'Chest', sets: 4, reps: 10, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Flat Dumbbell Press', muscleGroup: 'Chest', sets: 4, reps: 12, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Cable Flyes', muscleGroup: 'Chest', sets: 3, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Tricep Extensions', muscleGroup: 'Triceps', sets: 4, reps: 12, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Skull Crushers', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Back & Biceps',
//               focus: 'Back',
//               duration: 75,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Pull-ups', muscleGroup: 'Back', sets: 4, reps: 10, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'T-Bar Rows', muscleGroup: 'Back', sets: 4, reps: 10, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Lat Pulldowns', muscleGroup: 'Back', sets: 3, reps: 12, restTime: 75 },
//                 { id: trainingService.generateExerciseId(), name: 'Barbell Curls', muscleGroup: 'Biceps', sets: 4, reps: 12, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Hammer Curls', muscleGroup: 'Biceps', sets: 3, reps: 15, restTime: 60 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Legs',
//               focus: 'Legs',
//               duration: 85,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Squats', muscleGroup: 'Quads', sets: 4, reps: 12, restTime: 120 },
//                 { id: trainingService.generateExerciseId(), name: 'Romanian Deadlifts', muscleGroup: 'Hamstrings', sets: 4, reps: 12, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Leg Extensions', muscleGroup: 'Quads', sets: 4, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Leg Curls', muscleGroup: 'Hamstrings', sets: 4, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Walking Lunges', muscleGroup: 'Quads', sets: 3, reps: 20, restTime: 60 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Shoulders & Arms',
//               focus: 'Shoulders',
//               duration: 65,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Military Press', muscleGroup: 'Shoulders', sets: 4, reps: 10, restTime: 90 },
//                 { id: trainingService.generateExerciseId(), name: 'Lateral Raises', muscleGroup: 'Shoulders', sets: 4, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Front Raises', muscleGroup: 'Shoulders', sets: 3, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Face Pulls', muscleGroup: 'Shoulders', sets: 3, reps: 20, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Preacher Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
//               ]
//             },
//           ]
//         },
//         {
//           name: 'Home Workout Hero',
//           description: 'No equipment needed - perfect for home workouts',
//           difficulty: 'beginner',
//           duration: 4,
//           daysPerWeek: 3,
//           isActive: true,
//           workoutDays: [
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Full Body Home',
//               focus: 'Full Body',
//               duration: 45,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Push-ups', muscleGroup: 'Chest', sets: 4, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Bodyweight Squats', muscleGroup: 'Legs', sets: 4, reps: 20, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Plank', muscleGroup: 'Core', sets: 3, reps: 1, restTime: 60, description: 'Hold for 60 seconds' },
//                 { id: trainingService.generateExerciseId(), name: 'Glute Bridges', muscleGroup: 'Glutes', sets: 3, reps: 15, restTime: 45 },
//                 { id: trainingService.generateExerciseId(), name: 'Tricep Dips', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 45 },
//                 { id: trainingService.generateExerciseId(), name: 'Mountain Climbers', muscleGroup: 'Core', sets: 3, reps: 30, restTime: 45 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Upper Body Focus',
//               focus: 'Upper Body',
//               duration: 40,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Wide Push-ups', muscleGroup: 'Chest', sets: 4, reps: 12, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Diamond Push-ups', muscleGroup: 'Triceps', sets: 3, reps: 10, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Pike Push-ups', muscleGroup: 'Shoulders', sets: 3, reps: 10, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Superman', muscleGroup: 'Back', sets: 3, reps: 15, restTime: 45 },
//                 { id: trainingService.generateExerciseId(), name: 'Bird Dog', muscleGroup: 'Core', sets: 3, reps: 12, restTime: 45 },
//               ]
//             },
//             {
//               id: trainingService.generateWorkoutDayId(),
//               name: 'Lower Body & Core',
//               focus: 'Lower Body',
//               duration: 40,
//               exercises: [
//                 { id: trainingService.generateExerciseId(), name: 'Lunges', muscleGroup: 'Legs', sets: 4, reps: 12, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Squat Jumps', muscleGroup: 'Legs', sets: 3, reps: 15, restTime: 60 },
//                 { id: trainingService.generateExerciseId(), name: 'Calf Raises', muscleGroup: 'Calves', sets: 4, reps: 20, restTime: 45 },
//                 { id: trainingService.generateExerciseId(), name: 'Russian Twists', muscleGroup: 'Core', sets: 3, reps: 20, restTime: 45 },
//                 { id: trainingService.generateExerciseId(), name: 'Bicycle Crunches', muscleGroup: 'Core', sets: 3, reps: 30, restTime: 45 },
//               ]
//             },
//           ]
//         },
//       ];

//       // Add all 3 programs
//       const addedPrograms = [];
//       for (const program of randomPrograms) {
//         const newProgram = await trainingService.createProgram(program);
//         if (newProgram) {
//           addedPrograms.push(newProgram);
//         }
//       }

//       if (addedPrograms.length > 0) {
//         Alert.alert(
//           'Success', 
//           `Added ${addedPrograms.length} new programs!`,
//           [{ text: 'OK', onPress: loadPrograms }]
//         );
//         setShowAddTemplateModal(false);
//       } else {
//         throw new Error('No programs were created');
//       }
//     } catch (error) {
//       console.error('Error adding random programs:', error);
//       Alert.alert('Error', 'Failed to add programs');
//     } finally {
//       setAddingTemplates(false);
//     }
//   };

//   // Render program card
//   const renderProgramCard = ({ item }: { item: TrainingProgram }) => (
//     <TouchableOpacity 
//       style={styles.programCard}
//       onPress={() => router.push(`/(training)/${item.id}`)}
//     >
//       <View style={styles.cardHeader}>
//         <View style={styles.cardTitleContainer}>
//           <Text style={styles.programName}>{item.name}</Text>
//           <View style={styles.difficultyBadge}>
//             <Text style={[
//               styles.difficultyText,
//               item.difficulty === 'beginner' && styles.difficultyBeginner,
//               item.difficulty === 'intermediate' && styles.difficultyIntermediate,
//               item.difficulty === 'advanced' && styles.difficultyAdvanced,
//             ]}>
//               {item.difficulty.charAt(0).toUpperCase() + item.difficulty.slice(1)}
//             </Text>
//           </View>
//         </View>
        
//         <View style={styles.cardActions}>
//           <TouchableOpacity 
//             style={styles.activeButton}
//             onPress={() => handleToggleActive(item.id, item.isActive)}
//           >
//             <Ionicons 
//               name={item.isActive ? 'checkmark-circle' : 'checkmark-circle-outline'} 
//               size={24} 
//               color={item.isActive ? '#10B981' : '#9CA3AF'} 
//             />
//           </TouchableOpacity>
          
//           <TouchableOpacity 
//             style={styles.deleteButton}
//             onPress={() => handleDeleteProgram(item.id, item.name)}
//           >
//             <Ionicons name="trash-outline" size={20} color="#EF4444" />
//           </TouchableOpacity>
//         </View>
//       </View>
      
//       <Text style={styles.programDescription} numberOfLines={2}>
//         {item.description}
//       </Text>
      
//       <View style={styles.programStats}>
//         <View style={styles.statItem}>
//           <Ionicons name="calendar-outline" size={16} color="#6B7280" />
//           <Text style={styles.statText}>{item.duration} weeks</Text>
//         </View>
        
//         <View style={styles.statItem}>
//           <Ionicons name="barbell-outline" size={16} color="#6B7280" />
//           <Text style={styles.statText}>{item.daysPerWeek} days/week</Text>
//         </View>
        
//         <View style={styles.statItem}>
//           <Ionicons name="time-outline" size={16} color="#6B7280" />
//           <Text style={styles.statText}>{item.workoutDays.length} workouts</Text>
//         </View>
//       </View>
      
//       <View style={styles.workoutDaysPreview}>
//         {item.workoutDays.slice(0, 3).map((day, index) => (
//           <View key={day.id} style={styles.workoutDayTag}>
//             <Text style={styles.workoutDayText}>{day.name}</Text>
//           </View>
//         ))}
//         {item.workoutDays.length > 3 && (
//           <View style={styles.moreTag}>
//             <Text style={styles.moreText}>+{item.workoutDays.length - 3} more</Text>
//           </View>
//         )}
//       </View>
//     </TouchableOpacity>
//   );

//   // Empty state
//   const renderEmptyState = () => (
//     <View style={styles.emptyState}>
//       <Ionicons name="fitness-outline" size={64} color="#D1D5DB" />
//       <Text style={styles.emptyStateTitle}>No Training Programs</Text>
//       <Text style={styles.emptyStateText}>
//         Get started by creating your first training program
//       </Text>
//       <TouchableOpacity 
//         style={styles.emptyStateButton}
//         onPress={() => router.push('/(training)/add')}
//       >
//         <Text style={styles.emptyStateButtonText}>Create Program</Text>
//       </TouchableOpacity>
      
//       <TouchableOpacity 
//         style={[styles.emptyStateButton, styles.templateButton]}
//         onPress={() => setShowAddTemplateModal(true)}
//       >
//         <Text style={[styles.emptyStateButtonText, styles.templateButtonText]}>
//           Add Sample Programs
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#667eea" />
//         <Text style={styles.loadingText}>Loading programs...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Header
//         title="Training Programs"
//         subtitle="Manage your workout routines"
//         showBackButton={false}
//         rightAction={
//           <TouchableOpacity onPress={() => router.push('/(training)/add')}>
//             <Ionicons name="add-circle" size={28} color="#667eea" />
//           </TouchableOpacity>
//         }
//       />

//       <FlatList
//         data={programs}
//         renderItem={renderProgramCard}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.listContainer}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }
//         ListEmptyComponent={renderEmptyState}
//         ListHeaderComponent={
//           programs.length > 0 ? (
//             <View style={styles.statsContainer}>
//               <Text style={styles.statsTitle}>Overview</Text>
//               <View style={styles.statsRow}>
//                 <View style={styles.statCard}>
//                   <Text style={styles.statNumber}>{programs.length}</Text>
//                   <Text style={styles.statLabel}>Programs</Text>
//                 </View>
//                 <View style={styles.statCard}>
//                   <Text style={styles.statNumber}>
//                     {programs.reduce((total, p) => total + p.workoutDays.length, 0)}
//                   </Text>
//                   <Text style={styles.statLabel}>Workouts</Text>
//                 </View>
//                 <View style={styles.statCard}>
//                   <Text style={styles.statNumber}>
//                     {programs.filter(p => p.isActive).length}
//                   </Text>
//                   <Text style={styles.statLabel}>Active</Text>
//                 </View>
//               </View>
//             </View>
//           ) : null
//         }
//       />

//       {/* Add Templates Modal */}
//       <Modal
//         visible={showAddTemplateModal}
//         transparent={true}
//         animationType="slide"
//         onRequestClose={() => setShowAddTemplateModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Add Sample Programs</Text>
//               <TouchableOpacity onPress={() => setShowAddTemplateModal(false)}>
//                 <Ionicons name="close" size={24} color="#111827" />
//               </TouchableOpacity>
//             </View>

//             <View style={styles.modalBody}>
//               <Ionicons name="rocket-outline" size={48} color="#667eea" style={styles.modalIcon} />
//               <Text style={styles.modalDescription}>
//                 Add 3 pre-made training programs to get started:
//               </Text>
              
//               <View style={styles.templateList}>
//                 <View style={styles.templateItem}>
//                   <Ionicons name="barbell" size={20} color="#10B981" />
//                   <View style={styles.templateInfo}>
//                     <Text style={styles.templateName}>Strength Builder Pro</Text>
//                     <Text style={styles.templateDetails}>8 weeks • 4 days/week • Intermediate</Text>
//                   </View>
//                 </View>
                
//                 <View style={styles.templateItem}>
//                   <Ionicons name="body" size={20} color="#F59E0B" />
//                   <View style={styles.templateInfo}>
//                     <Text style={styles.templateName}>Hypertrophy Focus</Text>
//                     <Text style={styles.templateDetails}>12 weeks • 5 days/week • Advanced</Text>
//                   </View>
//                 </View>
                
//                 <View style={styles.templateItem}>
//                   <Ionicons name="home" size={20} color="#667eea" />
//                   <View style={styles.templateInfo}>
//                     <Text style={styles.templateName}>Home Workout Hero</Text>
//                     <Text style={styles.templateDetails}>4 weeks • 3 days/week • Beginner</Text>
//                   </View>
//                 </View>
//               </View>
//             </View>

//             <View style={styles.modalFooter}>
//               <TouchableOpacity 
//                 style={[styles.modalButton, styles.cancelButton]}
//                 onPress={() => setShowAddTemplateModal(false)}
//                 disabled={addingTemplates}
//               >
//                 <Text style={styles.cancelButtonText}>Cancel</Text>
//               </TouchableOpacity>
              
//               <TouchableOpacity 
//                 style={[styles.modalButton, styles.confirmButton]}
//                 onPress={addRandomPrograms}
//                 disabled={addingTemplates}
//               >
//                 {addingTemplates ? (
//                   <ActivityIndicator color="#ffffff" size="small" />
//                 ) : (
//                   <>
//                     <Ionicons name="add-circle-outline" size={20} color="#ffffff" />
//                     <Text style={styles.confirmButtonText}>Add Programs</Text>
//                   </>
//                 )}
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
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
//   listContainer: {
//     padding: 16,
//     paddingBottom: 32,
//   },
//   statsContainer: {
//     marginBottom: 20,
//   },
//   statsTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 12,
//   },
//   statsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 12,
//   },
//   statCard: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//     borderRadius: 12,
//     padding: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   statNumber: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 4,
//   },
//   statLabel: {
//     fontSize: 14,
//     color: '#6B7280',
//   },
//   programCard: {
//     backgroundColor: '#ffffff',
//     borderRadius: 16,
//     padding: 20,
//     marginBottom: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: 12,
//   },
//   cardTitleContainer: {
//     flex: 1,
//     marginRight: 12,
//   },
//   programName: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 8,
//   },
//   difficultyBadge: {
//     alignSelf: 'flex-start',
//   },
//   difficultyText: {
//     fontSize: 12,
//     fontWeight: '600',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   difficultyBeginner: {
//     backgroundColor: '#D1FAE5',
//     color: '#065F46',
//   },
//   difficultyIntermediate: {
//     backgroundColor: '#FEF3C7',
//     color: '#92400E',
//   },
//   difficultyAdvanced: {
//     backgroundColor: '#FEE2E2',
//     color: '#991B1B',
//   },
//   cardActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   activeButton: {
//     padding: 4,
//   },
//   deleteButton: {
//     padding: 4,
//   },
//   programDescription: {
//     fontSize: 14,
//     color: '#6B7280',
//     lineHeight: 20,
//     marginBottom: 16,
//   },
//   programStats: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//     paddingTop: 12,
//     borderTopWidth: 1,
//     borderTopColor: '#F3F4F6',
//   },
//   statItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   statText: {
//     fontSize: 14,
//     color: '#6B7280',
//   },
//   workoutDaysPreview: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 8,
//   },
//   workoutDayTag: {
//     backgroundColor: '#F3F4F6',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//   },
//   workoutDayText: {
//     fontSize: 12,
//     color: '#4B5563',
//     fontWeight: '500',
//   },
//   moreTag: {
//     backgroundColor: '#667eea',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//   },
//   moreText: {
//     fontSize: 12,
//     color: '#ffffff',
//     fontWeight: '500',
//   },
//   emptyState: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 60,
//     paddingHorizontal: 20,
//   },
//   emptyStateTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: {
//     fontSize: 16,
//     color: '#6B7280',
//     textAlign: 'center',
//     marginBottom: 24,
//     lineHeight: 24,
//   },
//   emptyStateButton: {
//     backgroundColor: '#667eea',
//     borderRadius: 12,
//     paddingHorizontal: 24,
//     paddingVertical: 14,
//     width: '100%',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   emptyStateButtonText: {
//     color: '#ffffff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   templateButton: {
//     backgroundColor: '#F3F4F6',
//     borderWidth: 2,
//     borderColor: '#667eea',
//   },
//   templateButtonText: {
//     color: '#667eea',
//   },
//   // Modal styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#ffffff',
//     borderRadius: 24,
//     width: '90%',
//     maxWidth: 400,
//     overflow: 'hidden',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E7EB',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#111827',
//   },
//   modalBody: {
//     padding: 20,
//   },
//   modalIcon: {
//     alignSelf: 'center',
//     marginBottom: 16,
//   },
//   modalDescription: {
//     fontSize: 16,
//     color: '#6B7280',
//     textAlign: 'center',
//     marginBottom: 24,
//     lineHeight: 24,
//   },
//   templateList: {
//     marginBottom: 8,
//   },
//   templateItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F9FAFB',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//   },
//   templateInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   templateName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#111827',
//     marginBottom: 4,
//   },
//   templateDetails: {
//     fontSize: 14,
//     color: '#6B7280',
//   },
//   modalFooter: {
//     flexDirection: 'row',
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#E5E7EB',
//     gap: 12,
//   },
//   modalButton: {
//     flex: 1,
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'row',
//     gap: 8,
//   },
//   cancelButton: {
//     backgroundColor: '#F3F4F6',
//   },
//   cancelButtonText: {
//     color: '#374151',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   confirmButton: {
//     backgroundColor: '#667eea',
//   },
//   confirmButtonText: {
//     color: '#ffffff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });