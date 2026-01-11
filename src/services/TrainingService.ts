// // src/services/trainingService.ts
// import AsyncStorage from '@react-native-async-storage/async-storage'; // Ensure the package is installed

// export interface Exercise {
//   id: string;
//   name: string;
//   muscleGroup: string;
//   description?: string;
//   sets: number;
//   reps: number;
//   restTime: number; // in seconds
//   equipment?: string[];
// }

// export interface WorkoutDay {
//   id: string;
//   name: string;
//   focus: string;
//   exercises: Exercise[];
//   duration: number; // in minutes
// }

// export interface TrainingProgram {
//   id: string;
//   name: string;
//   description: string;
//   difficulty: 'beginner' | 'intermediate' | 'advanced';
//   duration: number; // in weeks
//   daysPerWeek: number;
//   workoutDays: WorkoutDay[];
//   isActive: boolean;
//   createdAt: string;
//   updatedAt: string;
// }

// class TrainingService {
//   private readonly STORAGE_KEY = 'training_programs';
  
//   // Get all training programs
//   async getAllPrograms(): Promise<TrainingProgram[]> {
//     try {
//       const programsJson = await AsyncStorage.getItem(this.STORAGE_KEY);
//       return programsJson ? JSON.parse(programsJson) : [];
//     } catch (error) {
//       console.error('Error getting programs:', error);
//       return [];
//     }
//   }

//   // Get program by ID
//   async getProgramById(id: string): Promise<TrainingProgram | null> {
//     try {
//       const programs = await this.getAllPrograms();
//       return programs.find(program => program.id === id) || null;
//     } catch (error) {
//       console.error('Error getting program:', error);
//       return null;
//     }
//   }

//   // Create new program
//   async createProgram(programData: Omit<TrainingProgram, 'id' | 'createdAt' | 'updatedAt'>): Promise<TrainingProgram | null> {
//     try {
//       const programs = await this.getAllPrograms();
//       const newProgram: TrainingProgram = {
//         ...programData,
//         id: Date.now().toString(),
//         createdAt: new Date().toISOString(),
//         updatedAt: new Date().toISOString(),
//       };
      
//       programs.push(newProgram);
//       await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(programs));
//       return newProgram;
//     } catch (error) {
//       console.error('Error creating program:', error);
//       return null;
//     }
//   }

//   // Update program
//   async updateProgram(id: string, updates: Partial<TrainingProgram>): Promise<boolean> {
//     try {
//       const programs = await this.getAllPrograms();
//       const index = programs.findIndex(program => program.id === id);
      
//       if (index === -1) return false;
      
//       programs[index] = {
//         ...programs[index],
//         ...updates,
//         updatedAt: new Date().toISOString(),
//       };
      
//       await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(programs));
//       return true;
//     } catch (error) {
//       console.error('Error updating program:', error);
//       return false;
//     }
//   }

//   // Delete program
//   async deleteProgram(id: string): Promise<boolean> {
//     try {
//       const programs = await this.getAllPrograms();
//       const filteredPrograms = programs.filter(program => program.id !== id);
//       await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredPrograms));
//       return true;
//     } catch (error) {
//       console.error('Error deleting program:', error);
//       return false;
//     }
//   }

//   // Get default workout templates
//   getDefaultTemplates(): Omit<TrainingProgram, 'id' | 'createdAt' | 'updatedAt'>[] {
//     return [
//       // Push/Pull/Legs (PPL)
//       {
//         name: 'Push/Pull/Legs (PPL)',
//         description: 'Classic 6-day split focusing on pushing, pulling, and leg movements',
//         difficulty: 'intermediate',
//         duration: 8,
//         daysPerWeek: 6,
//         isActive: true,
//         workoutDays: [
//           {
//             id: 'push1',
//             name: 'Push Day 1',
//             focus: 'Chest, Shoulders, Triceps',
//             duration: 75,
//             exercises: [
//               { id: '1', name: 'Bench Press', muscleGroup: 'Chest', sets: 4, reps: 8, restTime: 90 },
//               { id: '2', name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 4, reps: 8, restTime: 90 },
//               { id: '3', name: 'Incline Dumbbell Press', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 75 },
//               { id: '4', name: 'Lateral Raises', muscleGroup: 'Shoulders', sets: 3, reps: 12, restTime: 60 },
//               { id: '5', name: 'Tricep Pushdowns', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//               { id: '6', name: 'Chest Dips', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 60 },
//             ]
//           },
//           {
//             id: 'pull1',
//             name: 'Pull Day 1',
//             focus: 'Back, Biceps',
//             duration: 75,
//             exercises: [
//               { id: '1', name: 'Deadlifts', muscleGroup: 'Back', sets: 4, reps: 6, restTime: 120 },
//               { id: '2', name: 'Pull-ups', muscleGroup: 'Back', sets: 4, reps: 8, restTime: 90 },
//               { id: '3', name: 'Barbell Rows', muscleGroup: 'Back', sets: 4, reps: 8, restTime: 90 },
//               { id: '4', name: 'Face Pulls', muscleGroup: 'Shoulders', sets: 3, reps: 15, restTime: 60 },
//               { id: '5', name: 'Barbell Curls', muscleGroup: 'Biceps', sets: 3, reps: 10, restTime: 60 },
//               { id: '6', name: 'Hammer Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
//             ]
//           },
//           {
//             id: 'legs1',
//             name: 'Legs Day 1',
//             focus: 'Legs, Glutes',
//             duration: 80,
//             exercises: [
//               { id: '1', name: 'Squats', muscleGroup: 'Quads', sets: 4, reps: 8, restTime: 120 },
//               { id: '2', name: 'Romanian Deadlifts', muscleGroup: 'Hamstrings', sets: 4, reps: 8, restTime: 90 },
//               { id: '3', name: 'Leg Press', muscleGroup: 'Quads', sets: 3, reps: 12, restTime: 75 },
//               { id: '4', name: 'Leg Curls', muscleGroup: 'Hamstrings', sets: 3, reps: 12, restTime: 60 },
//               { id: '5', name: 'Calf Raises', muscleGroup: 'Calves', sets: 4, reps: 15, restTime: 60 },
//               { id: '6', name: 'Lunges', muscleGroup: 'Quads', sets: 3, reps: 10, restTime: 60 },
//             ]
//           }
//         ]
//       },
//       // Upper/Lower Split
//       {
//         name: 'Upper/Lower Split',
//         description: '4-day split focusing on upper and lower body',
//         difficulty: 'beginner',
//         duration: 6,
//         daysPerWeek: 4,
//         isActive: true,
//         workoutDays: [
//           {
//             id: 'upper1',
//             name: 'Upper Body A',
//             focus: 'Chest, Back, Shoulders',
//             duration: 70,
//             exercises: [
//               { id: '1', name: 'Bench Press', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 90 },
//               { id: '2', name: 'Bent Over Rows', muscleGroup: 'Back', sets: 3, reps: 10, restTime: 90 },
//               { id: '3', name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 3, reps: 10, restTime: 75 },
//               { id: '4', name: 'Pull-ups', muscleGroup: 'Back', sets: 3, reps: 8, restTime: 60 },
//               { id: '5', name: 'Dumbbell Flyes', muscleGroup: 'Chest', sets: 3, reps: 12, restTime: 60 },
//               { id: '6', name: 'Face Pulls', muscleGroup: 'Shoulders', sets: 3, reps: 15, restTime: 60 },
//             ]
//           },
//           {
//             id: 'lower1',
//             name: 'Lower Body A',
//             focus: 'Legs',
//             duration: 65,
//             exercises: [
//               { id: '1', name: 'Squats', muscleGroup: 'Quads', sets: 3, reps: 10, restTime: 90 },
//               { id: '2', name: 'Romanian Deadlifts', muscleGroup: 'Hamstrings', sets: 3, reps: 10, restTime: 90 },
//               { id: '3', name: 'Leg Press', muscleGroup: 'Quads', sets: 3, reps: 12, restTime: 75 },
//               { id: '4', name: 'Leg Curls', muscleGroup: 'Hamstrings', sets: 3, reps: 12, restTime: 60 },
//               { id: '5', name: 'Calf Raises', muscleGroup: 'Calves', sets: 4, reps: 15, restTime: 60 },
//             ]
//           }
//         ]
//       },
//       // Full Body
//       {
//         name: 'Full Body Beginner',
//         description: '3-day full body routine for beginners',
//         difficulty: 'beginner',
//         duration: 4,
//         daysPerWeek: 3,
//         isActive: true,
//         workoutDays: [
//           {
//             id: 'full1',
//             name: 'Full Body Workout',
//             focus: 'Full Body',
//             duration: 60,
//             exercises: [
//               { id: '1', name: 'Squats', muscleGroup: 'Legs', sets: 3, reps: 10, restTime: 90 },
//               { id: '2', name: 'Bench Press', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 90 },
//               { id: '3', name: 'Bent Over Rows', muscleGroup: 'Back', sets: 3, reps: 10, restTime: 90 },
//               { id: '4', name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 3, reps: 10, restTime: 75 },
//               { id: '5', name: 'Bicep Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
//               { id: '6', name: 'Tricep Extensions', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//             ]
//           }
//         ]
//       },
//       // Bro Split
//       {
//         name: 'Bro Split',
//         description: '5-day muscle group split',
//         difficulty: 'advanced',
//         duration: 10,
//         daysPerWeek: 5,
//         isActive: true,
//         workoutDays: [
//           {
//             id: 'chest',
//             name: 'Chest Day',
//             focus: 'Chest',
//             duration: 70,
//             exercises: [
//               { id: '1', name: 'Flat Bench Press', muscleGroup: 'Chest', sets: 4, reps: 8, restTime: 90 },
//               { id: '2', name: 'Incline Dumbbell Press', muscleGroup: 'Chest', sets: 4, reps: 10, restTime: 90 },
//               { id: '3', name: 'Cable Flyes', muscleGroup: 'Chest', sets: 3, reps: 12, restTime: 60 },
//               { id: '4', name: 'Dips', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 60 },
//               { id: '5', name: 'Push-ups', muscleGroup: 'Chest', sets: 3, reps: 15, restTime: 45 },
//             ]
//           },
//           {
//             id: 'back',
//             name: 'Back Day',
//             focus: 'Back',
//             duration: 75,
//             exercises: [
//               { id: '1', name: 'Deadlifts', muscleGroup: 'Back', sets: 4, reps: 6, restTime: 120 },
//               { id: '2', name: 'Lat Pulldowns', muscleGroup: 'Back', sets: 4, reps: 10, restTime: 90 },
//               { id: '3', name: 'T-Bar Rows', muscleGroup: 'Back', sets: 4, reps: 10, restTime: 90 },
//               { id: '4', name: 'Seated Rows', muscleGroup: 'Back', sets: 3, reps: 12, restTime: 60 },
//               { id: '5', name: 'Hyperextensions', muscleGroup: 'Lower Back', sets: 3, reps: 15, restTime: 60 },
//             ]
//           },
//           {
//             id: 'shoulders',
//             name: 'Shoulders Day',
//             focus: 'Shoulders',
//             duration: 65,
//             exercises: [
//               { id: '1', name: 'Military Press', muscleGroup: 'Shoulders', sets: 4, reps: 8, restTime: 90 },
//               { id: '2', name: 'Dumbbell Lateral Raises', muscleGroup: 'Shoulders', sets: 4, reps: 12, restTime: 60 },
//               { id: '3', name: 'Front Raises', muscleGroup: 'Shoulders', sets: 3, reps: 12, restTime: 60 },
//               { id: '4', name: 'Reverse Flyes', muscleGroup: 'Shoulders', sets: 3, reps: 15, restTime: 60 },
//               { id: '5', name: 'Shrugs', muscleGroup: 'Traps', sets: 4, reps: 12, restTime: 60 },
//             ]
//           },
//           {
//             id: 'arms',
//             name: 'Arms Day',
//             focus: 'Biceps & Triceps',
//             duration: 60,
//             exercises: [
//               { id: '1', name: 'Barbell Curls', muscleGroup: 'Biceps', sets: 4, reps: 10, restTime: 60 },
//               { id: '2', name: 'Skull Crushers', muscleGroup: 'Triceps', sets: 4, reps: 10, restTime: 60 },
//               { id: '3', name: 'Preacher Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
//               { id: '4', name: 'Tricep Pushdowns', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//               { id: '5', name: 'Hammer Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
//               { id: '6', name: 'Overhead Tricep Extensions', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
//             ]
//           },
//           {
//             id: 'legs',
//             name: 'Legs Day',
//             focus: 'Legs',
//             duration: 80,
//             exercises: [
//               { id: '1', name: 'Barbell Squats', muscleGroup: 'Quads', sets: 4, reps: 8, restTime: 120 },
//               { id: '2', name: 'Leg Press', muscleGroup: 'Quads', sets: 4, reps: 10, restTime: 90 },
//               { id: '3', name: 'Romanian Deadlifts', muscleGroup: 'Hamstrings', sets: 4, reps: 10, restTime: 90 },
//               { id: '4', name: 'Leg Extensions', muscleGroup: 'Quads', sets: 3, reps: 15, restTime: 60 },
//               { id: '5', name: 'Leg Curls', muscleGroup: 'Hamstrings', sets: 3, reps: 15, restTime: 60 },
//               { id: '6', name: 'Calf Raises', muscleGroup: 'Calves', sets: 4, reps: 20, restTime: 60 },
//             ]
//           }
//         ]
//       }
//     ];
//   }

//   // Initialize with default templates
//   async initializeDefaultPrograms(): Promise<void> {
//     try {
//       const existingPrograms = await this.getAllPrograms();
//       if (existingPrograms.length === 0) {
//         const defaultPrograms = this.getDefaultTemplates();
//         for (const program of defaultPrograms) {
//           await this.createProgram(program);
//         }
//         console.log('Default training programs initialized');
//       }
//     } catch (error) {
//       console.error('Error initializing default programs:', error);
//     }
//   }

//   // Get active programs
//   async getActivePrograms(): Promise<TrainingProgram[]> {
//     const programs = await this.getAllPrograms();
//     return programs.filter(program => program.isActive);
//   }

//   // Toggle program active status
//   async toggleProgramActive(id: string): Promise<boolean> {
//     const program = await this.getProgramById(id);
//     if (!program) return false;
    
//     return this.updateProgram(id, { isActive: !program.isActive });
//   }

//   // Search programs
//   async searchPrograms(query: string): Promise<TrainingProgram[]> {
//     const programs = await this.getAllPrograms();
//     const lowerQuery = query.toLowerCase();
    
//     return programs.filter(program =>
//       program.name.toLowerCase().includes(lowerQuery) ||
//       program.description.toLowerCase().includes(lowerQuery) ||
//       program.difficulty.toLowerCase().includes(lowerQuery) ||
//       program.workoutDays.some(day => 
//         day.name.toLowerCase().includes(lowerQuery) ||
//         day.focus.toLowerCase().includes(lowerQuery)
//       )
//     );
//   }

//   // Get programs by difficulty
//   async getProgramsByDifficulty(difficulty: string): Promise<TrainingProgram[]> {
//     const programs = await this.getAllPrograms();
//     return programs.filter(program => program.difficulty === difficulty);
//   }

//   // Get total workout count
//   async getTotalWorkouts(): Promise<number> {
//     const programs = await this.getAllPrograms();
//     return programs.reduce((total, program) => total + program.workoutDays.length, 0);
//   }

//   // Get total exercise count
//   async getTotalExercises(): Promise<number> {
//     const programs = await this.getAllPrograms();
//     return programs.reduce((total, program) => {
//       return total + program.workoutDays.reduce((dayTotal, day) => {
//         return dayTotal + day.exercises.length;
//       }, 0);
//     }, 0);
//   }
// }

// export default new TrainingService();

// src/services/trainingService.ts - UPDATED VERSION
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  description?: string;
  sets: number;
  reps: number;
  restTime: number; // in seconds
  equipment?: string[];
}

export interface WorkoutDay {
  id: string;
  name: string;
  focus: string;
  exercises: Exercise[];
  duration: number; // in minutes
}

export interface TrainingProgram {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in weeks
  daysPerWeek: number;
  workoutDays: WorkoutDay[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Exercise database for suggestions
export const EXERCISE_DATABASE = [
  { name: 'Bench Press', muscleGroup: 'Chest', equipment: ['Barbell', 'Dumbbell'] },
  { name: 'Squats', muscleGroup: 'Legs', equipment: ['Barbell'] },
  { name: 'Deadlifts', muscleGroup: 'Back', equipment: ['Barbell'] },
  { name: 'Pull-ups', muscleGroup: 'Back', equipment: ['Pull-up Bar'] },
  { name: 'Push-ups', muscleGroup: 'Chest', equipment: ['Bodyweight'] },
  { name: 'Overhead Press', muscleGroup: 'Shoulders', equipment: ['Barbell', 'Dumbbell'] },
  { name: 'Bicep Curls', muscleGroup: 'Biceps', equipment: ['Dumbbell', 'Barbell'] },
  { name: 'Tricep Extensions', muscleGroup: 'Triceps', equipment: ['Cable', 'Dumbbell'] },
  { name: 'Leg Press', muscleGroup: 'Legs', equipment: ['Machine'] },
  { name: 'Lunges', muscleGroup: 'Legs', equipment: ['Bodyweight', 'Dumbbell'] },
  { name: 'Lat Pulldowns', muscleGroup: 'Back', equipment: ['Machine'] },
  { name: 'Chest Flyes', muscleGroup: 'Chest', equipment: ['Dumbbell', 'Machine'] },
  { name: 'Shoulder Press', muscleGroup: 'Shoulders', equipment: ['Dumbbell', 'Machine'] },
  { name: 'Leg Curls', muscleGroup: 'Hamstrings', equipment: ['Machine'] },
  { name: 'Leg Extensions', muscleGroup: 'Quads', equipment: ['Machine'] },
  { name: 'Calf Raises', muscleGroup: 'Calves', equipment: ['Machine', 'Bodyweight'] },
  { name: 'Planks', muscleGroup: 'Core', equipment: ['Bodyweight'] },
  { name: 'Russian Twists', muscleGroup: 'Core', equipment: ['Bodyweight', 'Medicine Ball'] },
  { name: 'Face Pulls', muscleGroup: 'Shoulders', equipment: ['Cable'] },
  { name: 'Hammer Curls', muscleGroup: 'Biceps', equipment: ['Dumbbell'] },
  { name: 'Skull Crushers', muscleGroup: 'Triceps', equipment: ['Barbell', 'Dumbbell'] },
  { name: 'Bent Over Rows', muscleGroup: 'Back', equipment: ['Barbell', 'Dumbbell'] },
  { name: 'Incline Bench Press', muscleGroup: 'Chest', equipment: ['Barbell', 'Dumbbell'] },
  { name: 'Romanian Deadlifts', muscleGroup: 'Hamstrings', equipment: ['Barbell'] },
  { name: 'Lateral Raises', muscleGroup: 'Shoulders', equipment: ['Dumbbell'] },
];

export const MUSCLE_GROUPS = [
  'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 
  'Quads', 'Hamstrings', 'Glutes', 'Calves', 'Core', 
  'Full Body', 'Upper Body', 'Lower Body'
];

export const EQUIPMENT_TYPES = [
  'Barbell', 'Dumbbell', 'Machine', 'Cable', 'Bodyweight', 
  'Kettlebell', 'Resistance Bands', 'Medicine Ball', 'Pull-up Bar'
];

class TrainingService {
  private readonly STORAGE_KEY = 'training_programs';
  private readonly EXERCISE_STORAGE_KEY = 'custom_exercises';
  
  // Get all training programs
  async getAllPrograms(): Promise<TrainingProgram[]> {
    try {
      const programsJson = await AsyncStorage.getItem(this.STORAGE_KEY);
      return programsJson ? JSON.parse(programsJson) : [];
    } catch (error) {
      console.error('Error getting programs:', error);
      return [];
    }
  }

  // Get program by ID
  async getProgramById(id: string): Promise<TrainingProgram | null> {
    try {
      const programs = await this.getAllPrograms();
      return programs.find(program => program.id === id) || null;
    } catch (error) {
      console.error('Error getting program:', error);
      return null;
    }
  }

  // Create new program
  async createProgram(programData: Omit<TrainingProgram, 'id' | 'createdAt' | 'updatedAt'>): Promise<TrainingProgram | null> {
    try {
      const programs = await this.getAllPrograms();
      const newProgram: TrainingProgram = {
        ...programData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      programs.push(newProgram);
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(programs));
      return newProgram;
    } catch (error) {
      console.error('Error creating program:', error);
      return null;
    }
  }

  // Update program
  async updateProgram(id: string, updates: Partial<TrainingProgram>): Promise<boolean> {
    try {
      const programs = await this.getAllPrograms();
      const index = programs.findIndex(program => program.id === id);
      
      if (index === -1) return false;
      
      programs[index] = {
        ...programs[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(programs));
      return true;
    } catch (error) {
      console.error('Error updating program:', error);
      return false;
    }
  }

  // Delete program
  async deleteProgram(id: string): Promise<boolean> {
    try {
      const programs = await this.getAllPrograms();
      const filteredPrograms = programs.filter(program => program.id !== id);
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredPrograms));
      return true;
    } catch (error) {
      console.error('Error deleting program:', error);
      return false;
    }
  }

  // Get custom exercises
  async getCustomExercises(): Promise<Exercise[]> {
    try {
      const exercisesJson = await AsyncStorage.getItem(this.EXERCISE_STORAGE_KEY);
      return exercisesJson ? JSON.parse(exercisesJson) : [];
    } catch (error) {
      console.error('Error getting custom exercises:', error);
      return [];
    }
  }

  // Save custom exercise
  async saveCustomExercise(exercise: Omit<Exercise, 'id'>): Promise<Exercise | null> {
    try {
      const exercises = await this.getCustomExercises();
      const newExercise: Exercise = {
        ...exercise,
        id: Date.now().toString(),
      };
      
      exercises.push(newExercise);
      await AsyncStorage.setItem(this.EXERCISE_STORAGE_KEY, JSON.stringify(exercises));
      return newExercise;
    } catch (error) {
      console.error('Error saving custom exercise:', error);
      return null;
    }
  }

  // Search exercises
  async searchExercises(query: string): Promise<any[]> {
    const allExercises = [...EXERCISE_DATABASE];
    const customExercises = await this.getCustomExercises();
    
    // Add custom exercises to search
    customExercises.forEach(exercise => {
      allExercises.push({
        name: exercise.name,
        muscleGroup: exercise.muscleGroup,
        equipment: exercise.equipment || []
      });
    });

    const lowerQuery = query.toLowerCase();
    return allExercises.filter(exercise =>
      exercise.name.toLowerCase().includes(lowerQuery) ||
      exercise.muscleGroup.toLowerCase().includes(lowerQuery)
    );
  }

  // Get exercises by muscle group
  async getExercisesByMuscleGroup(muscleGroup: string): Promise<any[]> {
    const allExercises = [...EXERCISE_DATABASE];
    const customExercises = await this.getCustomExercises();
    
    customExercises.forEach(exercise => {
      allExercises.push({
        name: exercise.name,
        muscleGroup: exercise.muscleGroup,
        equipment: exercise.equipment || []
      });
    });

    return allExercises.filter(exercise =>
      exercise.muscleGroup.toLowerCase() === muscleGroup.toLowerCase()
    );
  }

  // Get all exercises (for dropdown/autocomplete)
  async getAllExercises(): Promise<any[]> {
    const allExercises = [...EXERCISE_DATABASE];
    const customExercises = await this.getCustomExercises();
    
    customExercises.forEach(exercise => {
      allExercises.push({
        name: exercise.name,
        muscleGroup: exercise.muscleGroup,
        equipment: exercise.equipment || []
      });
    });

    return allExercises;
  }

  // Calculate total duration of workout days
  calculateTotalDuration(workoutDays: WorkoutDay[]): number {
    return workoutDays.reduce((total, day) => total + day.duration, 0);
  }

  // Calculate total exercises in program
  calculateTotalExercises(workoutDays: WorkoutDay[]): number {
    return workoutDays.reduce((total, day) => total + day.exercises.length, 0);
  }

  // Validate program data
  validateProgram(programData: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!programData.name?.trim()) {
      errors.push('Program name is required');
    }

    if (!programData.description?.trim()) {
      errors.push('Program description is required');
    }

    if (!['beginner', 'intermediate', 'advanced'].includes(programData.difficulty)) {
      errors.push('Invalid difficulty level');
    }

    if (!programData.duration || programData.duration < 1) {
      errors.push('Duration must be at least 1 week');
    }

    if (!programData.daysPerWeek || programData.daysPerWeek < 1 || programData.daysPerWeek > 7) {
      errors.push('Days per week must be between 1 and 7');
    }

    if (!programData.workoutDays || programData.workoutDays.length === 0) {
      errors.push('At least one workout day is required');
    } else {
      programData.workoutDays.forEach((day: any, index: number) => {
        if (!day.name?.trim()) {
          errors.push(`Workout day ${index + 1} name is required`);
        }
        if (!day.exercises || day.exercises.length === 0) {
          errors.push(`Workout day ${index + 1} must have at least one exercise`);
        } else {
          day.exercises.forEach((exercise: any, exIndex: number) => {
            if (!exercise.name?.trim()) {
              errors.push(`Exercise ${exIndex + 1} in ${day.name} must have a name`);
            }
            if (!exercise.sets || exercise.sets < 1) {
              errors.push(`Exercise ${exercise.name} must have at least 1 set`);
            }
            if (!exercise.reps || exercise.reps < 1) {
              errors.push(`Exercise ${exercise.name} must have at least 1 rep`);
            }
          });
        }
      });
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Generate program ID
  generateProgramId(): string {
    return `program_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Generate workout day ID
  generateWorkoutDayId(): string {
    return `day_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Generate exercise ID
  generateExerciseId(): string {
    return `ex_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Get default workout templates (moved here for consistency)
  getDefaultTemplates(): Omit<TrainingProgram, 'id' | 'createdAt' | 'updatedAt'>[] {
    return [
      // Push/Pull/Legs (PPL)
      {
        name: 'Push/Pull/Legs (PPL)',
        description: 'Classic 6-day split focusing on pushing, pulling, and leg movements',
        difficulty: 'intermediate',
        duration: 8,
        daysPerWeek: 6,
        isActive: true,
        workoutDays: [
          {
            id: 'push1',
            name: 'Push Day 1',
            focus: 'Chest, Shoulders, Triceps',
            duration: 75,
            exercises: [
              { id: '1', name: 'Bench Press', muscleGroup: 'Chest', sets: 4, reps: 8, restTime: 90 },
              { id: '2', name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 4, reps: 8, restTime: 90 },
              { id: '3', name: 'Incline Dumbbell Press', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 75 },
              { id: '4', name: 'Lateral Raises', muscleGroup: 'Shoulders', sets: 3, reps: 12, restTime: 60 },
              { id: '5', name: 'Tricep Pushdowns', muscleGroup: 'Triceps', sets: 3, reps: 12, restTime: 60 },
              { id: '6', name: 'Chest Dips', muscleGroup: 'Chest', sets: 3, reps: 10, restTime: 60 },
            ]
          },
          {
            id: 'pull1',
            name: 'Pull Day 1',
            focus: 'Back, Biceps',
            duration: 75,
            exercises: [
              { id: '1', name: 'Deadlifts', muscleGroup: 'Back', sets: 4, reps: 6, restTime: 120 },
              { id: '2', name: 'Pull-ups', muscleGroup: 'Back', sets: 4, reps: 8, restTime: 90 },
              { id: '3', name: 'Barbell Rows', muscleGroup: 'Back', sets: 4, reps: 8, restTime: 90 },
              { id: '4', name: 'Face Pulls', muscleGroup: 'Shoulders', sets: 3, reps: 15, restTime: 60 },
              { id: '5', name: 'Barbell Curls', muscleGroup: 'Biceps', sets: 3, reps: 10, restTime: 60 },
              { id: '6', name: 'Hammer Curls', muscleGroup: 'Biceps', sets: 3, reps: 12, restTime: 60 },
            ]
          },
          {
            id: 'legs1',
            name: 'Legs Day 1',
            focus: 'Legs, Glutes',
            duration: 80,
            exercises: [
              { id: '1', name: 'Squats', muscleGroup: 'Quads', sets: 4, reps: 8, restTime: 120 },
              { id: '2', name: 'Romanian Deadlifts', muscleGroup: 'Hamstrings', sets: 4, reps: 8, restTime: 90 },
              { id: '3', name: 'Leg Press', muscleGroup: 'Quads', sets: 3, reps: 12, restTime: 75 },
              { id: '4', name: 'Leg Curls', muscleGroup: 'Hamstrings', sets: 3, reps: 12, restTime: 60 },
              { id: '5', name: 'Calf Raises', muscleGroup: 'Calves', sets: 4, reps: 15, restTime: 60 },
              { id: '6', name: 'Lunges', muscleGroup: 'Quads', sets: 3, reps: 10, restTime: 60 },
            ]
          }
        ]
      },
      // Add other templates as needed...
    ];
  }

  // Initialize with default templates
  async initializeDefaultPrograms(): Promise<void> {
    try {
      const existingPrograms = await this.getAllPrograms();
      if (existingPrograms.length === 0) {
        const defaultPrograms = this.getDefaultTemplates();
        for (const program of defaultPrograms) {
          await this.createProgram(program);
        }
        console.log('Default training programs initialized');
      }
    } catch (error) {
      console.error('Error initializing default programs:', error);
    }
  }

  // Get active programs
  async getActivePrograms(): Promise<TrainingProgram[]> {
    const programs = await this.getAllPrograms();
    return programs.filter(program => program.isActive);
  }

  // Toggle program active status
  async toggleProgramActive(id: string): Promise<boolean> {
    const program = await this.getProgramById(id);
    if (!program) return false;
    
    return this.updateProgram(id, { isActive: !program.isActive });
  }

  // Search programs
  async searchPrograms(query: string): Promise<TrainingProgram[]> {
    const programs = await this.getAllPrograms();
    const lowerQuery = query.toLowerCase();
    
    return programs.filter(program =>
      program.name.toLowerCase().includes(lowerQuery) ||
      program.description.toLowerCase().includes(lowerQuery) ||
      program.difficulty.toLowerCase().includes(lowerQuery) ||
      program.workoutDays.some(day => 
        day.name.toLowerCase().includes(lowerQuery) ||
        day.focus.toLowerCase().includes(lowerQuery)
      )
    );
  }

  // Get programs by difficulty
  async getProgramsByDifficulty(difficulty: string): Promise<TrainingProgram[]> {
    const programs = await this.getAllPrograms();
    return programs.filter(program => program.difficulty === difficulty);
  }

  // Get total workout count
  async getTotalWorkouts(): Promise<number> {
    const programs = await this.getAllPrograms();
    return programs.reduce((total, program) => total + program.workoutDays.length, 0);
  }

  // Get total exercise count
  async getTotalExercises(): Promise<number> {
    const programs = await this.getAllPrograms();
    return programs.reduce((total, program) => {
      return total + program.workoutDays.reduce((dayTotal, day) => {
        return dayTotal + day.exercises.length;
      }, 0);
    }, 0);
  }

  // Get program statistics
  async getProgramStatistics(): Promise<{
    totalPrograms: number;
    activePrograms: number;
    totalWorkouts: number;
    totalExercises: number;
    byDifficulty: Record<string, number>;
  }> {
    const programs = await this.getAllPrograms();
    
    return {
      totalPrograms: programs.length,
      activePrograms: programs.filter(p => p.isActive).length,
      totalWorkouts: programs.reduce((total, p) => total + p.workoutDays.length, 0),
      totalExercises: programs.reduce((total, p) => {
        return total + p.workoutDays.reduce((dayTotal, day) => dayTotal + day.exercises.length, 0);
      }, 0),
      byDifficulty: {
        beginner: programs.filter(p => p.difficulty === 'beginner').length,
        intermediate: programs.filter(p => p.difficulty === 'intermediate').length,
        advanced: programs.filter(p => p.difficulty === 'advanced').length,
      }
    };
  }
}

export default new TrainingService();