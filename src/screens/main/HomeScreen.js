// // src/screens/main/HomeScreen.js
// import React, { useState, useEffect } from 'react';
// import { 
//   View, 
//   StyleSheet, 
//   ScrollView, 
//   TouchableOpacity, 
//   RefreshControl,
//   ActivityIndicator,
//   Dimensions 
// } from 'react-native';
// import { 
//   Title, 
//   Text, 
//   Card, 
//   Button, 
//   ProgressBar, 
//   Chip,
//   Badge 
// } from 'react-native-paper';
// import { useAuth } from 'src/contexts/AuthContext';
// import { db } from 'src/config/firebase';
// import { 
//   doc, 
//   getDoc, 
//   collection, 
//   query, 
//   where, 
//   getDocs,
//   onSnapshot 
// } from 'firebase/firestore';
// import { LinearGradient } from 'expo-linear-gradient';
// import { 
//   MaterialCommunityIcons, 
//   FontAwesome5, 
//   Ionicons 
// } from '@expo/vector-icons';

// // Import components
// import Header from 'components/Header';
// import Footer from 'components/Footer';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');

// const HomeScreen = ({ navigation }) => {
//   const { userData, user } = useAuth();
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [userStats, setUserStats] = useState(null);
//   const [todaysWorkout, setTodaysWorkout] = useState(null);
//   const [upcomingClasses, setUpcomingClasses] = useState([]);
//   const [membershipData, setMembershipData] = useState(null);
//   const [achievements, setAchievements] = useState([]);

//   // Fallback data for testing
//   const fallbackData = {
//     stats: {
//       totalWorkouts: 15,
//       totalCalories: 3500,
//       totalTime: 840,
//       streak: 5,
//       level: 2,
//       xp: 1250
//     },
//     membership: {
//       type: 'Premium',
//       expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
//       active: true
//     },
//     achievements: [
//       { name: 'First Workout', icon: 'trophy', date: new Date() },
//       { name: '5 Day Streak', icon: 'fire', date: new Date() }
//     ]
//   };

//   const fetchUserData = async () => {
//     try {
//       setLoading(true);

//       // If no user is logged in, use fallback data
    
//       // Try to fetch user document
//       const userDocRef = doc(db, 'users', user.uid);
//       const userDoc = await getDoc(userDocRef);
      
//       if (userDoc.exists()) {
//         const data = userDoc.data();
//         setUserStats(data.stats || fallbackData.stats);
//         setMembershipData(data.membership || fallbackData.membership);
//         setAchievements(data.achievements || fallbackData.achievements);
//       } else {
//         setUserStats(fallbackData.stats);
//         setMembershipData(fallbackData.membership);
//         setAchievements(fallbackData.achievements);
//       }

//       // Try to fetch today's workout
//       try {
//         const today = new Date().toISOString().split('T')[0];
//         const workoutQuery = query(
//           collection(db, 'workouts'),
//           where('userId', '==', user.uid),
//           where('date', '==', today)
//         );
        
//         const workoutSnapshot = await getDocs(workoutQuery);
        
//         if (!workoutSnapshot.empty) {
//           const workoutData = workoutSnapshot.docs[0].data();
//           setTodaysWorkout({
//             id: workoutSnapshot.docs[0].id,
//             ...workoutData
//           });
//         } else {
//           setTodaysWorkout(null);
//         }
//       } catch (workoutError) {
//         setTodaysWorkout(null);
//       }

//       // Try to fetch upcoming classes
//       try {
//         const today = new Date().toISOString().split('T')[0];
//         const classesQuery = query(
//           collection(db, 'classes'),
//           where('date', '>=', today)
//         );
        
//         const classesSnapshot = await getDocs(classesQuery);
//         const classes = classesSnapshot.docs.map(doc => ({
//           id: doc.id,
//           ...doc.data()
//         })).slice(0, 2);
        
//         setUpcomingClasses(classes);
//       } catch (classesError) {
//         setUpcomingClasses([]);
//       }

//     } catch (error) {
//       console.error('Error fetching data:', error);
//       setUserStats(fallbackData.stats);
//       setMembershipData(fallbackData.membership);
//       setAchievements(fallbackData.achievements);
//       setTodaysWorkout(null);
//       setUpcomingClasses([]);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchUserData();

//     if (user) {
//       const userDocRef = doc(db, 'users', user.uid);
//       const unsubscribe = onSnapshot(
//         userDocRef, 
//         (doc) => {
//           if (doc.exists()) {
//             const data = doc.data();
//             setUserStats(data.stats || fallbackData.stats);
//           }
//         },
//         (error) => {
//           console.log('Real-time listener error:', error);
//         }
//       );

//       return () => unsubscribe();
//     }
//   }, [user]);

//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchUserData();
//   };

//   const calculateProgress = () => {
//     if (!userStats) return 0;
//     const xpForNextLevel = userStats.level * 1000;
//     return Math.min(userStats.xp / xpForNextLevel, 1);
//   };

//   const formatTime = (minutes) => {
//     if (!minutes) return '0h 0m';
//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;
//     return `${hours}h ${mins}m`;
//   };

//   const handleQuickAction = (action) => {
//     switch(action) {
//       case 'workout':
//         navigation.navigate('');
//         break;
//       case 'schedule':
//         navigation.navigate('Schedule');
//         break;
//       case 'progress':
//         navigation.navigate('Progress');
//         break;
//       case 'nutrition':
//         navigation.navigate('Nutrition');
//         break;
//     }
//   };

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       if (loading) {
//         setLoading(false);
//         setUserStats(fallbackData.stats);
//         setMembershipData(fallbackData.membership);
//         setAchievements(fallbackData.achievements);
//       }
//     }, 5000);

//     return () => clearTimeout(timeout);
//   }, [loading]);

//   if (loading && !refreshing) {
//     return (
//       <View style={styles.fullContainer}>
//         <Header title="Dashboard" />
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#667eea" />
//           <Text style={styles.loadingText}>Loading your dashboard...</Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.fullContainer}>
//       <Header title="Dashboard" />
      
//       <ScrollView 
//         style={styles.container}
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl 
//             refreshing={refreshing} 
//             onRefresh={onRefresh}
//             colors={['#667eea']}
//             tintColor="#667eea"
//           />
//         }
//         contentContainerStyle={styles.scrollContent}
//       >
//         {/* Welcome Card */}
//         <Card style={styles.welcomeCard}>
//           <LinearGradient
//             colors={['#667eea', '#764ba2']}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 0 }}
//             style={styles.welcomeGradient}
//           >
//             <Card.Content style={styles.welcomeContent}>
//               <View style={styles.welcomeText}>
//                 <Text style={styles.greeting}>
//                   {new Date().getHours() < 12 ? 'Good Morning' : 
//                    new Date().getHours() < 18 ? 'Good Afternoon' : 'Good Evening'}
//                 </Text>
//                 <Text style={styles.userName}>
//                   {userData?.firstName || 'Fitness'} {userData?.lastName || 'Enthusiast'}
//                 </Text>
//                 <View style={styles.levelContainer}>
//                   <MaterialCommunityIcons name="trophy" size={16} color="#FFD700" />
//                   <Text style={styles.levelText}>Level {userStats?.level || 1}</Text>
//                   <View style={styles.xpContainer}>
//                     <ProgressBar 
//                       progress={calculateProgress()} 
//                       color="#FFD700"
//                       style={styles.xpBar}
//                     />
//                     <Text style={styles.xpText}>
//                       {userStats?.xp || 0} / {(userStats?.level || 1) * 1000} XP
//                     </Text>
//                   </View>
//                 </View>
//               </View>
//             </Card.Content>
//           </LinearGradient>
//         </Card>

//         {/* Stats Overview */}
//         <View style={styles.statsGrid}>
//           <StatCard
//             icon="fire"
//             iconColor="#FF6B6B"
//             value={userStats?.totalCalories || 0}
//             label="Calories Burned"
//             onPress={() => handleQuickAction('progress')}
//           />
//           <StatCard
//             icon="timer"
//             iconColor="#4ECDC4"
//             value={formatTime(userStats?.totalTime || 0)}
//             label="Workout Time"
//             onPress={() => handleQuickAction('workout')}
//           />
//           <StatCard
//             icon="trophy"
//             iconColor="#FFD93D"
//             value={userStats?.streak || 0}
//             label="Day Streak"
//             unit={userStats?.streak > 0 ? "🔥" : ""}
//             onPress={() => handleQuickAction('progress')}
//           />
//           <StatCard
//             icon="weight-lifter"
//             iconColor="#45B7D1"
//             value={userStats?.totalWorkouts || 0}
//             label="Total Workouts"
//             onPress={() => handleQuickAction('workout')}
//           />
//         </View>

//         {/* Today's Focus Section */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Title style={styles.sectionTitle}>Today's Focus</Title>
//             <Button 
//               mode="text" 
//               compact
//               onPress={() => navigation.navigate('WorkoutPlanner')}
//               textColor="#667eea"
//             >
//               {todaysWorkout ? 'Edit' : 'Add'}
//             </Button>
//           </View>
          
//           {todaysWorkout ? (
//             <Card style={styles.focusCard}>
//               <Card.Content>
//                 <View style={styles.focusHeader}>
//                   <View>
//                     <Text style={styles.focusTitle}>{todaysWorkout.name}</Text>
//                     <Text style={styles.focusSubtitle}>
//                       {todaysWorkout.type} • {todaysWorkout.duration || '60'} min
//                     </Text>
//                   </View>
//                   <Chip 
//                     icon="progress-clock"
//                     mode="outlined"
//                     style={styles.progressChip}
//                   >
//                     {Math.round((todaysWorkout.progress || 0) * 100)}%
//                   </Chip>
//                 </View>
                
//                 <ProgressBar 
//                   progress={todaysWorkout.progress || 0} 
//                   color="#667eea" 
//                   style={styles.focusProgress} 
//                 />
                
//                 <View style={styles.focusActions}>
//                   <Button 
//                     mode="outlined"
//                     onPress={() => navigation.navigate('WorkoutSession', { workoutId: todaysWorkout.id })}
//                     style={styles.focusButton}
//                   >
//                     View Details
//                   </Button>
//                   <Button 
//                     mode="contained"
//                     icon="play"
//                     onPress={() => navigation.navigate('WorkoutSession', { workoutId: todaysWorkout.id })}
//                     style={styles.focusButton}
//                     contentStyle={styles.continueButtonContent}
//                   >
//                     Continue
//                   </Button>
//                 </View>
//               </Card.Content>
//             </Card>
//           ) : (
//             <Card style={styles.emptyFocusCard}>
//               <Card.Content style={styles.emptyFocusContent}>
//                 <MaterialCommunityIcons name="calendar-plus" size={40} color="#ccc" />
//                 <Text style={styles.emptyFocusText}>No workout scheduled for today</Text>
//                 <Button 
//                   mode="contained"
//                   icon="plus"
//                   onPress={() => navigation.navigate('WorkoutPlanner')}
//                   style={styles.addWorkoutButton}
//                 >
//                   Plan Workout
//                 </Button>
//               </Card.Content>
//             </Card>
//           )}
//         </View>

//         {/* Quick Actions */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Title style={styles.sectionTitle}>Quick Actions</Title>
//             <Text style={styles.sectionSubtitle}>Jump right in</Text>
//           </View>
          
//           <View style={styles.quickActionsGrid}>
//             {[
//               { icon: 'dumbbell', label: 'Workout', color: '#FF6B6B', action: 'workout' },
//               { icon: 'calendar', label: 'Schedule', color: '#4ECDC4', action: 'schedule' },
//               { icon: 'chart-line', label: 'Progress', color: '#45B7D1', action: 'progress' },
//               { icon: 'food-apple', label: 'Nutrition', color: '#96CEB4', action: 'nutrition' },
//               { icon: 'timer', label: 'Quick Start', color: '#FF9A76', action: 'workout' },
//               { icon: 'account-group', label: 'Classes', color: '#764ba2', action: 'schedule' },
//             ].map((action, index) => (
//               <TouchableOpacity
//                 key={index}
//                 style={[styles.quickAction, { backgroundColor: action.color }]}
//                 onPress={() => handleQuickAction(action.action)}
//               >
//                 <MaterialCommunityIcons name={action.icon} size={24} color="white" />
//                 <Text style={styles.quickActionText}>{action.label}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>

//         {/* Upcoming Classes */}
//         {upcomingClasses.length > 0 && (
//           <View style={styles.section}>
//             <View style={styles.sectionHeader}>
//               <Title style={styles.sectionTitle}>Upcoming Classes</Title>
//               <Button 
//                 mode="text" 
//                 compact
//                 onPress={() => navigation.navigate('Classes')}
//                 textColor="#667eea"
//               >
//                 View All
//               </Button>
//             </View>
            
//             {upcomingClasses.slice(0, 2).map((classItem) => (
//               <Card key={classItem.id} style={styles.classCard}>
//                 <Card.Content style={styles.classContent}>
//                   <View>
//                     <View style={styles.classHeader}>
//                       <Text style={styles.className}>{classItem.name}</Text>
//                       {classItem.spots > 0 && (
//                         <Badge style={styles.spotsBadge}>{classItem.spots} spots left</Badge>
//                       )}
//                     </View>
//                     <View style={styles.classDetails}>
//                       <View style={styles.classDetail}>
//                         <Ionicons name="time" size={14} color="#666" />
//                         <Text style={styles.classDetailText}>{classItem.time}</Text>
//                       </View>
//                       <View style={styles.classDetail}>
//                         <FontAwesome5 name="user" size={12} color="#666" />
//                         <Text style={styles.classDetailText}>{classItem.trainer}</Text>
//                       </View>
//                       <View style={styles.classDetail}>
//                         <MaterialCommunityIcons name="calendar" size={14} color="#666" />
//                         <Text style={styles.classDetailText}>{classItem.date}</Text>
//                       </View>
//                     </View>
//                   </View>
//                   <Button
//                     mode="outlined"
//                     compact
//                     onPress={() => navigation.navigate('ClassDetails', { classId: classItem.id })}
//                     style={styles.classButton}
//                   >
//                     Details
//                   </Button>
//                 </Card.Content>
//               </Card>
//             ))}
//           </View>
//         )}

//         {/* Membership Status */}
//         {membershipData && (
//           <View style={styles.section}>
//             <Card style={styles.membershipCard}>
//               <LinearGradient
//                 colors={['#667eea', '#764ba2']}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 0 }}
//                 style={styles.membershipGradient}
//               >
//                 <Card.Content>
//                   <View style={styles.membershipContent}>
//                     <MaterialCommunityIcons name="crown" size={32} color="#FFD700" />
//                     <View style={styles.membershipInfo}>
//                       <Text style={styles.membershipTitle}>{membershipData.type} Member</Text>
//                       <Text style={styles.membershipText}>
//                         Active • Expires {membershipData.expiresAt?.toDate?.().toLocaleDateString() || 'N/A'}
//                       </Text>
//                     </View>
//                   </View>
//                   <Button 
//                     mode="contained"
//                     onPress={() => navigation.navigate('Membership')}
//                     style={styles.membershipButton}
//                     contentStyle={styles.membershipButtonContent}
//                   >
//                     View Details
//                   </Button>
//                 </Card.Content>
//               </LinearGradient>
//             </Card>
//           </View>
//         )}

//         {/* Recent Achievements */}
//         {achievements.length > 0 && (
//           <View style={styles.section}>
//             <View style={styles.sectionHeader}>
//               <Title style={styles.sectionTitle}>Recent Achievements</Title>
//               <Button 
//                 mode="text" 
//                 compact
//                 onPress={() => navigation.navigate('Achievements')}
//                 textColor="#667eea"
//               >
//                 View All
//               </Button>
//             </View>
            
//             <ScrollView 
//               horizontal 
//               showsHorizontalScrollIndicator={false}
//               style={styles.achievementsScroll}
//             >
//               {achievements.slice(0, 5).map((achievement, index) => (
//                 <View key={index} style={styles.achievementItem}>
//                   <View style={styles.achievementIcon}>
//                     <MaterialCommunityIcons 
//                       name={achievement.icon || 'trophy'} 
//                       size={32} 
//                       color="#FFD700" 
//                     />
//                   </View>
//                   <Text style={styles.achievementName} numberOfLines={2}>
//                     {achievement.name}
//                   </Text>
//                   <Text style={styles.achievementDate}>
//                     {achievement.date?.toDate?.().toLocaleDateString() || 'Today'}
//                   </Text>
//                 </View>
//               ))}
//             </ScrollView>
//           </View>
//         )}

//         {/* Daily Tip */}
//         <View style={styles.section}>
//           <Card style={styles.tipCard}>
//             <Card.Content>
//               <View style={styles.tipHeader}>
//                 <MaterialCommunityIcons name="lightbulb" size={24} color="#FFD93D" />
//                 <Title style={styles.tipTitle}>Daily Tip</Title>
//               </View>
//               <Text style={styles.tipText}>
//                 Stay hydrated! Drink at least 500ml of water 30 minutes before your workout 
//                 for optimal performance and recovery.
//               </Text>
//             </Card.Content>
//           </Card>
//         </View>

//         {/* Footer Spacer */}
//         <View style={styles.footerSpacer} />
//       </ScrollView>
      
//       <Footer />
//     </View>
//   );
// };

// // Stat Card Component
// const StatCard = ({ icon, iconColor, value, label, unit = '', onPress }) => (
//   <TouchableOpacity onPress={onPress} style={styles.statCard}>
//     <MaterialCommunityIcons name={icon} size={24} color={iconColor} />
//     <View style={styles.statTextContainer}>
//       <Text style={styles.statValue}>
//         {value} {unit && <Text style={styles.statUnit}>{unit}</Text>}
//       </Text>
//       <Text style={styles.statLabel}>{label}</Text>
//     </View>
//   </TouchableOpacity>
// );

// const styles = StyleSheet.create({
//   fullContainer: {
//     flex: 1,
//     backgroundColor: '#f8f9fa',
//   },
//   container: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingBottom: 20,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f8f9fa',
//   },
//   loadingText: {
//     marginTop: 20,
//     color: '#666',
//     fontSize: 16,
//   },
  
//   // Welcome Card
//   welcomeCard: {
//     marginHorizontal: 16,
//     marginTop: 16,
//     borderRadius: 20,
//     overflow: 'hidden',
//     elevation: 4,
//   },
//   welcomeGradient: {
//     borderRadius: 20,
//   },
//   welcomeContent: {
//     padding: 24,
//   },
//   greeting: {
//     color: 'rgba(255, 255, 255, 0.9)',
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   userName: {
//     color: 'white',
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 12,
//   },
//   levelContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   levelText: {
//     color: '#FFD700',
//     fontSize: 14,
//     fontWeight: '600',
//     marginLeft: 6,
//     marginRight: 12,
//   },
//   xpContainer: {
//     flex: 1,
//   },
//   xpBar: {
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//   },
//   xpText: {
//     color: 'rgba(255, 255, 255, 0.8)',
//     fontSize: 10,
//     marginTop: 4,
//     textAlign: 'right',
//   },
  
//   // Stats Grid
//   statsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     paddingHorizontal: 16,
//     marginTop: 16,
//     gap: 12,
//   },
//   statCard: {
//     flex: 1,
//     minWidth: (SCREEN_WIDTH - 44) / 2,
//     backgroundColor: 'white',
//     borderRadius: 16,
//     padding: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//   },
//   statTextContainer: {
//     marginLeft: 12,
//     flex: 1,
//   },
//   statValue: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   statUnit: {
//     fontSize: 16,
//   },
//   statLabel: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//   },
  
//   // Sections
//   section: {
//     marginTop: 24,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     marginBottom: 12,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   sectionSubtitle: {
//     fontSize: 14,
//     color: '#666',
//   },
  
//   // Today's Focus
//   focusCard: {
//     marginHorizontal: 16,
//     borderRadius: 16,
//     elevation: 2,
//   },
//   focusHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: 16,
//   },
//   focusTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 4,
//   },
//   focusSubtitle: {
//     fontSize: 14,
//     color: '#666',
//   },
//   progressChip: {
//     backgroundColor: 'rgba(102, 126, 234, 0.1)',
//     borderColor: '#667eea',
//   },
//   focusProgress: {
//     height: 8,
//     borderRadius: 4,
//     marginBottom: 16,
//   },
//   focusActions: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: 12,
//   },
//   focusButton: {
//     flex: 1,
//     borderRadius: 10,
//   },
//   continueButtonContent: {
//     flexDirection: 'row-reverse',
//   },
  
//   emptyFocusCard: {
//     marginHorizontal: 16,
//     borderRadius: 16,
//     borderStyle: 'dashed',
//     borderWidth: 2,
//     borderColor: '#e0e0e0',
//     backgroundColor: 'transparent',
//   },
//   emptyFocusContent: {
//     alignItems: 'center',
//     paddingVertical: 32,
//   },
//   emptyFocusText: {
//     fontSize: 16,
//     color: '#999',
//     marginTop: 12,
//     marginBottom: 16,
//   },
//   addWorkoutButton: {
//     borderRadius: 10,
//     backgroundColor: '#667eea',
//   },
  
//   // Quick Actions
//   quickActionsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     paddingHorizontal: 16,
//     gap: 12,
//   },
//   quickAction: {
//     width: (SCREEN_WIDTH - 56) / 3,
//     height: 100,
//     borderRadius: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//   },
//   quickActionText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: '600',
//     marginTop: 8,
//     textAlign: 'center',
//   },
  
//   // Classes
//   classCard: {
//     marginHorizontal: 16,
//     marginBottom: 12,
//     borderRadius: 16,
//     elevation: 2,
//   },
//   classContent: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   classHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   className: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     flex: 1,
//     marginRight: 12,
//   },
//   spotsBadge: {
//     backgroundColor: '#4ECDC4',
//   },
//   classDetails: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 12,
//   },
//   classDetail: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   classDetailText: {
//     fontSize: 12,
//     color: '#666',
//     marginLeft: 4,
//   },
//   classButton: {
//     borderRadius: 8,
//     borderColor: '#667eea',
//   },
  
//   // Membership
//   membershipCard: {
//     marginHorizontal: 16,
//     borderRadius: 16,
//     overflow: 'hidden',
//     elevation: 3,
//   },
//   membershipGradient: {
//     borderRadius: 16,
//   },
//   membershipContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   membershipInfo: {
//     marginLeft: 12,
//     flex: 1,
//   },
//   membershipTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   membershipText: {
//     fontSize: 14,
//     color: 'rgba(255, 255, 255, 0.9)',
//     marginTop: 2,
//   },
//   membershipButton: {
//     borderRadius: 10,
//     backgroundColor: 'white',
//   },
//   membershipButtonContent: {
//     paddingVertical: 6,
//   },
  
//   // Achievements
//   achievementsScroll: {
//     paddingHorizontal: 16,
//   },
//   achievementItem: {
//     alignItems: 'center',
//     marginRight: 16,
//     padding: 16,
//     backgroundColor: 'white',
//     borderRadius: 16,
//     width: 120,
//     elevation: 2,
//   },
//   achievementIcon: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: '#fff9e6',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   achievementName: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#333',
//     textAlign: 'center',
//     marginBottom: 4,
//     height: 32,
//   },
//   achievementDate: {
//     fontSize: 10,
//     color: '#999',
//   },
  
//   // Tip
//   tipCard: {
//     marginHorizontal: 16,
//     borderRadius: 16,
//     backgroundColor: '#fff9e6',
//     elevation: 2,
//   },
//   tipHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   tipTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     marginLeft: 8,
//   },
//   tipText: {
//     fontSize: 14,
//     color: '#666',
//     lineHeight: 20,
//   },
  
//   // Footer Spacer
//   footerSpacer: {
//     height: 100,
//   },
// });

// export default HomeScreen;

// src/screens/main/HomeScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  RefreshControl,
  ActivityIndicator,
  Dimensions 
} from 'react-native';
import { 
  Title, 
  Text, 
  Card, 
  Button, 
  ProgressBar, 
  Chip,
  Badge 
} from 'react-native-paper';
import { useAuth } from 'src/contexts/AuthContext';
import { db } from 'src/config/firebase';
import { 
  doc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  onSnapshot 
} from 'firebase/firestore';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  MaterialCommunityIcons, 
  FontAwesome5, 
  Ionicons 
} from '@expo/vector-icons';

// Import components
import Header from 'components/Header';
import Footer from 'components/Footer';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { userData, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userStats, setUserStats] = useState(null);
  const [todaysWorkout, setTodaysWorkout] = useState(null);
  const [upcomingClasses, setUpcomingClasses] = useState([]);
  const [membershipData, setMembershipData] = useState(null);
  const [achievements, setAchievements] = useState([]);

  // Fallback data for testing - FIXED: Changed "lewd" to "level"
  const fallbackData = {
    stats: {
      totalWorkouts: 15,
      totalCalories: 3500,
      totalTime: 840,
      streak: 5,
      level: 2,  // FIXED: was "lewd: 7" in your screenshot
      xp: 1250
    },
    membership: {
      type: 'Premium',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      active: true
    },
    achievements: [
      { name: 'First Workout', icon: 'trophy', date: new Date() },
      { name: '5 Day Streak', icon: 'fire', date: new Date() }
    ]
  };

  // FIXED: Removed typo in function name - was "fetchNonData" in error screenshot
  const fetchUserData = async () => {
    try {
      setLoading(true);

      // If no user is logged in, use fallback data
      if (!user) {
        setUserStats(fallbackData.stats);
        setMembershipData(fallbackData.membership);
        setAchievements(fallbackData.achievements);
        setTodaysWorkout(null);
        setUpcomingClasses([]);
        return;
      }
    
      // Try to fetch user document
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserStats(data.stats || fallbackData.stats);
        setMembershipData(data.membership || fallbackData.membership);
        setAchievements(data.achievements || fallbackData.achievements);
      } else {
        setUserStats(fallbackData.stats);
        setMembershipData(fallbackData.membership);
        setAchievements(fallbackData.achievements);
      }

      // Try to fetch today's workout
      try {
        const today = new Date().toISOString().split('T')[0];
        const workoutQuery = query(
          collection(db, 'workouts'),
          where('userId', '==', user.uid),
          where('date', '==', today)
        );
        
        const workoutSnapshot = await getDocs(workoutQuery);
        
        if (!workoutSnapshot.empty) {
          const workoutData = workoutSnapshot.docs[0].data();
          setTodaysWorkout({
            id: workoutSnapshot.docs[0].id,
            ...workoutData
          });
        } else {
          setTodaysWorkout(null);
        }
      } catch (workoutError) {
        console.log('Error fetching workout:', workoutError);
        setTodaysWorkout(null);
      }

      // Try to fetch upcoming classes
      try {
        const today = new Date().toISOString().split('T')[0];
        const classesQuery = query(
          collection(db, 'classes'),
          where('date', '>=', today)
        );
        
        const classesSnapshot = await getDocs(classesQuery);
        const classes = classesSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })).slice(0, 2);
        
        setUpcomingClasses(classes);
      } catch (classesError) {
        console.log('Error fetching classes:', classesError);
        setUpcomingClasses([]);
      }

    } catch (error) {
      console.error('Error fetching data:', error);
      setUserStats(fallbackData.stats);
      setMembershipData(fallbackData.membership);
      setAchievements(fallbackData.achievements);
      setTodaysWorkout(null);
      setUpcomingClasses([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUserData();

    if (user) {
      const userDocRef = doc(db, 'users', user.uid);
      const unsubscribe = onSnapshot(
        userDocRef, 
        (doc) => {
          if (doc.exists()) {
            const data = doc.data();
            setUserStats(data.stats || fallbackData.stats);
          }
        },
        (error) => {
          console.log('Real-time listener error:', error);
        }
      );

      return () => unsubscribe();
    }
  }, [user]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchUserData();
  };

  const calculateProgress = () => {
    if (!userStats) return 0;
    const xpForNextLevel = userStats.level * 1000;
    return Math.min(userStats.xp / xpForNextLevel, 1);
  };

  const formatTime = (minutes) => {
    if (!minutes) return '0h 0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleQuickAction = (action) => {
    switch(action) {
      case 'workout':
        navigation.navigate('Workout');
        break;
      case 'schedule':
        navigation.navigate('Schedule');
        break;
      case 'progress':
        navigation.navigate('Progress');
        break;
      case 'nutrition':
        navigation.navigate('Nutrition');
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (loading) {
        setLoading(false);
        setUserStats(fallbackData.stats);
        setMembershipData(fallbackData.membership);
        setAchievements(fallbackData.achievements);
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [loading]);

  if (loading && !refreshing) {
    return (
      <View style={styles.fullContainer}>
        <Header title="Dashboard" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667eea" />
          <Text style={styles.loadingText}>Loading your dashboard...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.fullContainer}>
      <Header title="Dashboard" />
      
      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            colors={['#667eea']}
            tintColor="#667eea"
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* Welcome Card */}
        <Card style={styles.welcomeCard}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.welcomeGradient}
          >
            <Card.Content style={styles.welcomeContent}>
              <View style={styles.welcomeText}>
                <Text style={styles.greeting}>
                  {new Date().getHours() < 12 ? 'Good Morning' : 
                   new Date().getHours() < 18 ? 'Good Afternoon' : 'Good Evening'}
                </Text>
                <Text style={styles.userName}>
                  {userData?.firstName || 'Fitness'} {userData?.lastName || 'Enthusiast'}
                </Text>
                <View style={styles.levelContainer}>
                  <MaterialCommunityIcons name="trophy" size={16} color="#FFD700" />
                  <Text style={styles.levelText}>Level {userStats?.level || 1}</Text>
                  <View style={styles.xpContainer}>
                    <ProgressBar 
                      progress={calculateProgress()} 
                      color="#FFD700"
                      style={styles.xpBar}
                    />
                    <Text style={styles.xpText}>
                      {userStats?.xp || 0} / {(userStats?.level || 1) * 1000} XP
                    </Text>
                  </View>
                </View>
              </View>
            </Card.Content>
          </LinearGradient>
        </Card>

        {/* Stats Overview */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="fire"
            iconColor="#FF6B6B"
            value={userStats?.totalCalories || 0}
            label="Calories Burned"
            onPress={() => handleQuickAction('progress')}
          />
          <StatCard
            icon="timer"
            iconColor="#4ECDC4"
            value={formatTime(userStats?.totalTime || 0)}
            label="Workout Time"
            onPress={() => handleQuickAction('workout')}
          />
          <StatCard
            icon="trophy"
            iconColor="#FFD93D"
            value={userStats?.streak || 0}
            label="Day Streak"
            unit={userStats?.streak > 0 ? "🔥" : ""}
            onPress={() => handleQuickAction('progress')}
          />
          <StatCard
            icon="weight-lifter"
            iconColor="#45B7D1"
            value={userStats?.totalWorkouts || 0}
            label="Total Workouts"
            onPress={() => handleQuickAction('workout')}
          />
        </View>

        {/* Today's Focus Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Title style={styles.sectionTitle}>Today's Focus</Title>
            <Button 
              mode="text" 
              compact
              onPress={() => navigation.navigate('WorkoutPlanner')}
              textColor="#667eea"
            >
              {todaysWorkout ? 'Edit' : 'Add'}
            </Button>
          </View>
          
          {todaysWorkout ? (
            <Card style={styles.focusCard}>
              <Card.Content>
                <View style={styles.focusHeader}>
                  <View>
                    <Text style={styles.focusTitle}>{todaysWorkout.name}</Text>
                    <Text style={styles.focusSubtitle}>
                      {todaysWorkout.type} • {todaysWorkout.duration || '60'} min
                    </Text>
                  </View>
                  <Chip 
                    icon="progress-clock"
                    mode="outlined"
                    style={styles.progressChip}
                  >
                    {Math.round((todaysWorkout.progress || 0) * 100)}%
                  </Chip>
                </View>
                
                <ProgressBar 
                  progress={todaysWorkout.progress || 0} 
                  color="#667eea" 
                  style={styles.focusProgress} 
                />
                
                <View style={styles.focusActions}>
                  <Button 
                    mode="outlined"
                    onPress={() => navigation.navigate('WorkoutSession', { workoutId: todaysWorkout.id })}
                    style={styles.focusButton}
                  >
                    View Details
                  </Button>
                  <Button 
                    mode="contained"
                    icon="play"
                    onPress={() => navigation.navigate('WorkoutSession', { workoutId: todaysWorkout.id })}
                    style={styles.focusButton}
                    contentStyle={styles.continueButtonContent}
                  >
                    Continue
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ) : (
            <Card style={styles.emptyFocusCard}>
              <Card.Content style={styles.emptyFocusContent}>
                <MaterialCommunityIcons name="calendar-plus" size={40} color="#ccc" />
                <Text style={styles.emptyFocusText}>No workout scheduled for today</Text>
                <Button 
                  mode="contained"
                  icon="plus"
                  onPress={() => navigation.navigate('WorkoutPlanner')}
                  style={styles.addWorkoutButton}
                >
                  Plan Workout
                </Button>
              </Card.Content>
            </Card>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Title style={styles.sectionTitle}>Quick Actions</Title>
            <Text style={styles.sectionSubtitle}>Jump right in</Text>
          </View>
          
          <View style={styles.quickActionsGrid}>
            {[
              { icon: 'dumbbell', label: 'Workout', color: '#FF6B6B', action: 'workout' },
              { icon: 'calendar', label: 'Schedule', color: '#4ECDC4', action: 'schedule' },
              { icon: 'chart-line', label: 'Progress', color: '#45B7D1', action: 'progress' },
              { icon: 'food-apple', label: 'Nutrition', color: '#96CEB4', action: 'nutrition' },
              { icon: 'timer', label: 'Quick Start', color: '#FF9A76', action: 'workout' },
              { icon: 'account-group', label: 'Classes', color: '#764ba2', action: 'schedule' },
            ].map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickAction, { backgroundColor: action.color }]}
                onPress={() => handleQuickAction(action.action)}
              >
                <MaterialCommunityIcons name={action.icon} size={24} color="white" />
                <Text style={styles.quickActionText}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Classes */}
        {upcomingClasses.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Title style={styles.sectionTitle}>Upcoming Classes</Title>
              <Button 
                mode="text" 
                compact
                onPress={() => navigation.navigate('Classes')}
                textColor="#667eea"
              >
                View All
              </Button>
            </View>
            
            {upcomingClasses.slice(0, 2).map((classItem) => (
              <Card key={classItem.id} style={styles.classCard}>
                <Card.Content style={styles.classContent}>
                  <View>
                    <View style={styles.classHeader}>
                      <Text style={styles.className}>{classItem.name}</Text>
                      {classItem.spots > 0 && (
                        <Badge style={styles.spotsBadge}>{classItem.spots} spots left</Badge>
                      )}
                    </View>
                    <View style={styles.classDetails}>
                      <View style={styles.classDetail}>
                        <Ionicons name="time" size={14} color="#666" />
                        <Text style={styles.classDetailText}>{classItem.time}</Text>
                      </View>
                      <View style={styles.classDetail}>
                        <FontAwesome5 name="user" size={12} color="#666" />
                        <Text style={styles.classDetailText}>{classItem.trainer}</Text>
                      </View>
                      <View style={styles.classDetail}>
                        <MaterialCommunityIcons name="calendar" size={14} color="#666" />
                        <Text style={styles.classDetailText}>{classItem.date}</Text>
                      </View>
                    </View>
                  </View>
                  <Button
                    mode="outlined"
                    compact
                    onPress={() => navigation.navigate('ClassDetails', { classId: classItem.id })}
                    style={styles.classButton}
                  >
                    Details
                  </Button>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}

        {/* Membership Status */}
        {membershipData && (
          <View style={styles.section}>
            <Card style={styles.membershipCard}>
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.membershipGradient}
              >
                <Card.Content>
                  <View style={styles.membershipContent}>
                    <MaterialCommunityIcons name="crown" size={32} color="#FFD700" />
                    <View style={styles.membershipInfo}>
                      <Text style={styles.membershipTitle}>{membershipData.type} Member</Text>
                      <Text style={styles.membershipText}>
                        Active • Expires {membershipData.expiresAt?.toDate?.().toLocaleDateString() || 'N/A'}
                      </Text>
                    </View>
                  </View>
                  <Button 
                    mode="contained"
                    onPress={() => navigation.navigate('Membership')}
                    style={styles.membershipButton}
                    contentStyle={styles.membershipButtonContent}
                  >
                    View Details
                  </Button>
                </Card.Content>
              </LinearGradient>
            </Card>
          </View>
        )}

        {/* Recent Achievements */}
        {achievements.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Title style={styles.sectionTitle}>Recent Achievements</Title>
              <Button 
                mode="text" 
                compact
                onPress={() => navigation.navigate('Achievements')}
                textColor="#667eea"
              >
                View All
              </Button>
            </View>
            
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.achievementsScroll}
            >
              {achievements.slice(0, 5).map((achievement, index) => (
                <View key={index} style={styles.achievementItem}>
                  <View style={styles.achievementIcon}>
                    <MaterialCommunityIcons 
                      name={achievement.icon || 'trophy'} 
                      size={32} 
                      color="#FFD700" 
                    />
                  </View>
                  <Text style={styles.achievementName} numberOfLines={2}>
                    {achievement.name}
                  </Text>
                  <Text style={styles.achievementDate}>
                    {achievement.date?.toDate?.().toLocaleDateString() || 'Today'}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Daily Tip */}
        <View style={styles.section}>
          <Card style={styles.tipCard}>
            <Card.Content>
              <View style={styles.tipHeader}>
                <MaterialCommunityIcons name="lightbulb" size={24} color="#FFD93D" />
                <Title style={styles.tipTitle}>Daily Tip</Title>
              </View>
              <Text style={styles.tipText}>
                Stay hydrated! Drink at least 500ml of water 30 minutes before your workout 
                for optimal performance and recovery.
              </Text>
            </Card.Content>
          </Card>
        </View>

        {/* Footer Spacer */}
        <View style={styles.footerSpacer} />
      </ScrollView>
      
      <Footer />
    </View>
  );
};

// Stat Card Component
const StatCard = ({ icon, iconColor, value, label, unit = '', onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.statCard}>
    <MaterialCommunityIcons name={icon} size={24} color={iconColor} />
    <View style={styles.statTextContainer}>
      <Text style={styles.statValue}>
        {value} {unit && <Text style={styles.statUnit}>{unit}</Text>}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 20,
    color: '#666',
    fontSize: 16,
  },
  
  // Welcome Card
  welcomeCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 4,
  },
  welcomeGradient: {
    borderRadius: 20,
  },
  welcomeContent: {
    padding: 24,
  },
  greeting: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    marginBottom: 4,
  },
  userName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
    marginRight: 12,
  },
  xpContainer: {
    flex: 1,
  },
  xpBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  xpText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'right',
  },
  
  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: (SCREEN_WIDTH - 44) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  statTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statUnit: {
    fontSize: 16,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  
  // Sections
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  
  // Today's Focus
  focusCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    elevation: 2,
  },
  focusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  focusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  focusSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  progressChip: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    borderColor: '#667eea',
  },
  focusProgress: {
    height: 8,
    borderRadius: 4,
    marginBottom: 16,
  },
  focusActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  focusButton: {
    flex: 1,
    borderRadius: 10,
  },
  continueButtonContent: {
    flexDirection: 'row-reverse',
  },
  
  emptyFocusCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: 'transparent',
  },
  emptyFocusContent: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyFocusText: {
    fontSize: 16,
    color: '#999',
    marginTop: 12,
    marginBottom: 16,
  },
  addWorkoutButton: {
    borderRadius: 10,
    backgroundColor: '#667eea',
  },
  
  // Quick Actions
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  quickAction: {
    width: (SCREEN_WIDTH - 56) / 3,
    height: 100,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  quickActionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  
  // Classes
  classCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    elevation: 2,
  },
  classContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  className: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  spotsBadge: {
    backgroundColor: '#4ECDC4',
  },
  classDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  classDetailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  classButton: {
    borderRadius: 8,
    borderColor: '#667eea',
  },
  
  // Membership
  membershipCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  membershipGradient: {
    borderRadius: 16,
  },
  membershipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  membershipInfo: {
    marginLeft: 12,
    flex: 1,
  },
  membershipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  membershipText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  membershipButton: {
    borderRadius: 10,
    backgroundColor: 'white',
  },
  membershipButtonContent: {
    paddingVertical: 6,
  },
  
  // Achievements
  achievementsScroll: {
    paddingHorizontal: 16,
  },
  achievementItem: {
    alignItems: 'center',
    marginRight: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 16,
    width: 120,
    elevation: 2,
  },
  achievementIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff9e6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
    height: 32,
  },
  achievementDate: {
    fontSize: 10,
    color: '#999',
  },
  
  // Tip
  tipCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#fff9e6',
    elevation: 2,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  
  // Footer Spacer
  footerSpacer: {
    height: 100,
  },
});

export default HomeScreen;