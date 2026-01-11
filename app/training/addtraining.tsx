// // Add this to your app/training/add.tsx

// // Add this state
// const [showTemplateModal, setShowTemplateModal] = useState(false);

// // Add this function
// const handleUseTemplate = (template: any) => {
//   setFormData({
//     name: template.name,
//     description: template.description,
//     difficulty: template.difficulty,
//     duration: template.duration,
//     daysPerWeek: template.daysPerWeek,
//     workoutDays: template.workoutDays,
//     isActive: true,
//   });
//   setShowTemplateModal(false);
// };

// // Add this button in your JSX (in the formContainer)
// <View style={styles.templateSection}>
//   <Text style={styles.sectionTitle}>Quick Start Templates</Text>
//   <View style={styles.templateGrid}>
//     <TouchableOpacity 
//       style={styles.templateCard}
//       onPress={() => handleUseTemplate({
//         name: 'Beginner Full Body',
//         description: 'Perfect for starting your fitness journey',
//         difficulty: 'beginner',
//         duration: 4,
//         daysPerWeek: 3,
//         workoutDays: [{
//           id: trainingService.generateWorkoutDayId(),
//           name: 'Full Body Workout',
//           focus: 'Full Body',
//           exercises: [
//             { id: trainingService.generateExerciseId(), name: 'Squats', muscleGroup: 'Legs', sets: 3, reps: 10, restTime: 90 },
//             { id: trainingService.generateExerciseId(), name: 'Push-ups', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 90 },
//             { id: trainingService.generateExerciseId(), name: 'Bent Over Rows', muscleGroup: 'Back', sets: 3, reps: 10, restTime: 90 },
//             { id: trainingService.generateExerciseId(), name: 'Plank', muscleGroup: 'Core', sets: 3, reps: 1, restTime: 60 },
//           ],
//           duration: 45,
//         }],
//       })}
//     >
//       <Ionicons name="person-outline" size={24} color="#667eea" />
//       <Text style={styles.templateName}>Beginner</Text>
//       <Text style={styles.templateDesc}>Full Body</Text>
//     </TouchableOpacity>
    
//     <TouchableOpacity 
//       style={styles.templateCard}
//       onPress={() => handleUseTemplate({
//         name: 'Intermediate PPL Split',
//         description: 'Push, Pull, Legs split for intermediate lifters',
//         difficulty: 'intermediate',
//         duration: 8,
//         daysPerWeek: 6,
//         workoutDays: [
//           {
//             id: trainingService.generateWorkoutDayId(),
//             name: 'Push Day',
//             focus: 'Chest, Shoulders',
//             exercises: [
//               { id: trainingService.generateExerciseId(), name: 'Bench Press', muscleGroup: 'Chest', sets: 4, reps: 8, restTime: 90 },
//               { id: trainingService.generateExerciseId(), name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 4, reps: 8, restTime: 90 },
//               { id: trainingService.generateExerciseId(), name: 'Tricep Pushdowns', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//             ],
//             duration: 60,
//           },
//           {
//             id: trainingService.generateWorkoutDayId(),
//             name: 'Pull Day',
//             focus: 'Back, Biceps',
//             exercises: [
//               { id: trainingService.generateExerciseId(), name: 'Pull-ups', muscleGroup: 'Back', sets: 4, reps: 8, restTime: 90 },
//               { id: trainingService.generateExerciseId(), name: 'Barbell Rows', muscleGroup: 'Back', sets: 4, reps: 8, restTime: 90 },
//               { id: trainingService.generateExerciseId(), name: 'Barbell Curls', muscleGroup: 'Biceps', sets: 3, reps: 10, restTime: 60 },
//             ],
//             duration: 60,
//           },
//         ],
//       })}
//     >
//       <Ionicons name="barbell-outline" size={24} color="#F59E0B" />
//       <Text style={styles.templateName}>Intermediate</Text>
//       <Text style={styles.templateDesc}>PPL Split</Text>
//     </TouchableOpacity>
    
//     <TouchableOpacity 
//       style={styles.templateCard}
//       onPress={() => handleUseTemplate({
//         name: 'Home Workout',
//         description: 'No equipment needed workout routine',
//         difficulty: 'beginner',
//         duration: 4,
//         daysPerWeek: 3,
//         workoutDays: [{
//           id: trainingService.generateWorkoutDayId(),
//           name: 'Home Full Body',
//           focus: 'Full Body',
//           exercises: [
//             { id: trainingService.generateExerciseId(), name: 'Push-ups', muscleGroup: 'Chest', sets: 4, reps: 15, restTime: 60 },
//             { id: trainingService.generateExerciseId(), name: 'Bodyweight Squats', muscleGroup: 'Legs', sets: 4, reps: 20, restTime: 60 },
//             { id: trainingService.generateExerciseId(), name: 'Plank', muscleGroup: 'Core', sets: 3, reps: 1, restTime: 60 },
//             { id: trainingService.generateExerciseId(), name: 'Lunges', muscleGroup: 'Legs', sets: 3, reps: 12, restTime: 60 },
//           ],
//           duration: 40,
//         }],
//       })}
//     >
//       <Ionicons name="home-outline" size={24} color="#10B981" />
//       <Text style={styles.templateName}>Home</Text>
//       <Text style={styles.templateDesc}>No Equipment</Text>
//     </TouchableOpacity>
//   </View>
// </View>

// // Add these styles
// templateSection: {
//   marginBottom: 20,
// },
// sectionTitle: {
//   fontSize: 16,
//   fontWeight: '600',
//   color: '#374151',
//   marginBottom: 12,
// },
// templateGrid: {
//   flexDirection: 'row',
//   gap: 12,
// },
// templateCard: {
//   flex: 1,
//   backgroundColor: '#ffffff',
//   borderRadius: 12,
//   padding: 16,
//   alignItems: 'center',
//   borderWidth: 2,
//   borderColor: '#F3F4F6',
// },
// templateName: {
//   fontSize: 14,
//   fontWeight: '600',
//   color: '#111827',
//   marginTop: 8,
// },
// templateDesc: {
//   fontSize: 12,
//   color: '#6B7280',
//   marginTop: 2,
// },