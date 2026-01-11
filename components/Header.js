
// import { router, useRouter } from 'expo-router';
// import React, { useState } from 'react';
// import {
//   View,
//   StyleSheet,
//   TouchableOpacity,
//   StatusBar,
//   Alert,
//   Modal,
//   Platform,
// } from 'react-native';
// import {
//   Text,
//   Avatar,
//   IconButton,
//   Menu,
//   Divider,
//   Badge,
//   Button,
// } from 'react-native-paper';
// import { LinearGradient } from 'expo-linear-gradient';
// import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
// import { useAuth } from 'src/contexts/AuthContext';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const Header = ({ title = 'Dashboard', showBackButton = false }) => {
//   const { user, userData, logout } = useAuth();
//   const navigation = useNavigation();
//   const route = useRoute();
//   const [visible, setVisible] = useState(false);
//   const [menuVisible, setMenuVisible] = useState(false);
//   const [notifications] = useState(3);

//   const getUserInitials = () => {
//     if (userData?.firstName && userData?.lastName) {
//       return `${userData.firstName.charAt(0)}${userData.lastName.charAt(0)}`.toUpperCase();
//     } else if (userData?.displayName) {
//       return userData.displayName.charAt(0).toUpperCase();
//     } else if (user?.email) {
//       return user.email.charAt(0).toUpperCase();
//     }
//     return 'U';
//   };

//   // Logout handler
//   const handleDirectLogout = async () => {
//     console.log('🔄 DIRECT LOGOUT CLICKED');
    
//     try {
//       console.log('📞 Calling logout() from AuthContext...');
//       const result = await logout();
//       console.log('📝 Logout result:', result);
      
//       if (result.success) {
//         console.log('🎉 Logout successful, navigating to Login');
//         navigation.reset({
//           index: 0,
//           routes: [{ name: 'Login' }],
//         });
//       }
//     } catch (error) {
//       console.error('❌ Logout error:', error);
//     }
//   };

//   // Login handler - navigates to Login screen
//   const handleLoginPress = () => {
//     console.log('🔑 Login button pressed');
//     router.push('/login');
//   };

//   const handleNotificationPress = () => {
//     navigation.navigate('Notifications');
//     setVisible(false);
//   };

//   const handleProfilePress = () => {
//     navigation.navigate('Profile');
//     setMenuVisible(false);
//   };

//   const handleSettingsPress = () => {
//     navigation.navigate('Settings');
//     setMenuVisible(false);
//   };

//   const navItems = [
//     { id: 'home', icon: 'home', label: 'Home', screen: 'Home' },
//     { id: 'workout', icon: 'dumbbell', label: 'Workouts', route:'listpage' },
//     { id: 'schedule', icon: 'calendar', label: 'Schedule', screen: 'Schedule' },
//     { id: 'progress', icon: 'chart-line', label: 'Progress', screen: 'Progress' },
//     { id: 'nutrition', icon: 'food-apple', label: 'Nutrition', screen: 'Nutrition' },
//   ];

//   // Get active item based on current route
//   const getActiveItem = () => {
//     const routeName = route.name;
//     const item = navItems.find(item => item.screen === routeName);
//     return item ? item.id : 'home';
//   };

//   const activeItem = getActiveItem();

//   // =============================================
//   // DIFFERENT HEADER CONTENT BASED ON AUTH STATE
//   // =============================================

//   // If user is NOT authenticated, show simplified header with Login button
//   if (!user) {
//     return (
//       <>
//         <StatusBar barStyle="light-content" backgroundColor="#667eea" />
//         <LinearGradient
//           colors={['#667eea', '#764ba2']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 0 }}
//           style={styles.headerContainer}
//         >
//           <View style={styles.header}>
//             {/* Logo */}
//             <TouchableOpacity
//               style={styles.logoContainer}
//               onPress={() => router.push('/')}
//             >
//               <MaterialCommunityIcons name="dumbbell" size={28} color="white" />
//               <Text style={styles.logoText}>FITPRO</Text>
//             </TouchableOpacity>

//             {/* Title */}
//             <View style={styles.headerTitle}>
//               <Text style={styles.title}>{title}</Text>
//             </View>

//             {/* Login Button (when not authenticated) */}
//             <TouchableOpacity
//               style={styles.loginButton}
//               onPress={handleLoginPress}
//             >
//               <Ionicons name="log-in-outline" size={20} color="white" />
//               <Text style={styles.loginButtonText}>Login</Text>
//             </TouchableOpacity>
//           </View>
//         </LinearGradient>
//       </>
//     );
//   }

//   // =============================================
//   // USER IS AUTHENTICATED - SHOW FULL HEADER
//   // =============================================
//   return (
//     <>
//       <StatusBar barStyle="light-content" backgroundColor="#667eea" />
//       <LinearGradient
//         colors={['#667eea', '#764ba2']}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 0 }}
//         style={styles.headerContainer}
//       >
//         <View style={styles.header}>
//           {showBackButton ? (
//             <IconButton
//               icon="arrow-left"
//               iconColor="white"
//               size={24}
//               onPress={() => navigation.goBack()}
//               style={styles.backButton}
//             />
//           ) : (
//             <TouchableOpacity
//               style={styles.logoContainer}
//               onPress={() => router.push('/')}
//             >
//               <MaterialCommunityIcons name="dumbbell" size={28} color="white" />
//               <Text style={styles.logoText}>FITPRO</Text>
//             </TouchableOpacity>
//           )}

//           <View style={styles.headerTitle}>
//             <Text style={styles.title}>{title}</Text>
//           </View>

//           <View style={styles.headerActions}>
//             <TouchableOpacity
//               style={styles.notificationButton}
//               onPress={handleNotificationPress}
//             >
//               <Ionicons name="notifications-outline" size={24} color="white" />
//               {notifications > 0 && (
//                 <Badge 
//                   size={16} 
//                   style={styles.notificationBadge}
//                   visible={notifications > 0}
//                 >
//                   {notifications > 9 ? '9+' : notifications}
//                 </Badge>
//               )}
//             </TouchableOpacity>

//             <Menu
//               visible={menuVisible}
//               onDismiss={() => setMenuVisible(false)}
//               anchor={
//                 <TouchableOpacity
//                   style={styles.profileButton}
//                   onPress={() => setMenuVisible(true)}
//                 >
//                   <Avatar.Text
//                     size={36}
//                     label={getUserInitials()}
//                     style={styles.avatar}
//                     labelStyle={styles.avatarText}
//                   />
//                 </TouchableOpacity>
//               }
//               contentStyle={styles.menuContent}
//               style={styles.menu}
//             >
//               <View style={styles.menuHeader}>
//                 <Avatar.Text
//                   size={50}
//                   label={getUserInitials()}
//                   style={styles.menuAvatar}
//                   labelStyle={styles.menuAvatarText}
//                 />
//                 <View style={styles.menuUserInfo}>
//                   <Text style={styles.menuUserName} numberOfLines={1}>
//                     {userData?.firstName && userData?.lastName 
//                       ? `${userData.firstName} ${userData.lastName}`
//                       : userData?.displayName || user?.email || 'User'
//                     }
//                   </Text>
//                   <Text style={styles.menuUserEmail} numberOfLines={1}>
//                     {user?.email || 'No email'}
//                   </Text>
//                 </View>
//               </View>
//               <Divider style={styles.menuDivider} />
//               <Menu.Item
//                 leadingIcon="account"
//                 onPress={handleProfilePress}
//                 title="Profile"
//                 titleStyle={styles.menuItemText}
//               />
//               <Menu.Item
//                 leadingIcon="cog"
//                 onPress={handleSettingsPress}
//                 title="Settings"
//                 titleStyle={styles.menuItemText}
//               />
//               <Menu.Item
//                 leadingIcon="help-circle"
//                 onPress={() => {
//                   setMenuVisible(false);
//                   navigation.navigate('Help');
//                 }}
//                 title="Help & Support"
//                 titleStyle={styles.menuItemText}
//               />
//               <Divider style={styles.menuDivider} />
//               <Menu.Item
//                 leadingIcon="logout"
//                 onPress={handleDirectLogout}
//                 title="Logout"
//                 titleStyle={[styles.menuItemText, styles.logoutText]}
//               />
//             </Menu>
//           </View>
//         </View>

//         {/* Bottom Navigation Bar - Only show when user is authenticated */}
//         <View style={styles.bottomNav}>
//           {navItems.map((item) => (
//             <TouchableOpacity
//               key={item.id}
//               style={[
//                 styles.navItem,
//                 activeItem === item.id && styles.navItemActive,
//               ]}
//               onPress={() => {
//                 if (activeItem !== item.id) {
//                   navigation.navigate(item.screen);
//                 }
//               }}
//             >
//               <MaterialCommunityIcons
//                 name={item.icon}
//                 size={24}
//                 color={activeItem === item.id ? '#667eea' : '#999'}
//               />
//               <Text
//                 style={[
//                   styles.navText,
//                   activeItem === item.id && styles.navTextActive,
//                 ]}
//               >
//                 {item.label}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </View>
//       </LinearGradient>

//       {/* Search Modal */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={visible}
//         onRequestClose={() => setVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <TouchableOpacity
//             style={styles.modalBackground}
//             activeOpacity={1}
//             onPress={() => setVisible(false)}
//           />
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Search</Text>
//             {/* Add search functionality here */}
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   headerContainer: {
//     paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 8,
//     zIndex: 1000,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingBottom: 12,
//   },
//   backButton: {
//     margin: 0,
//   },
//   logoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   logoText: {
//     color: 'white',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginLeft: 8,
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   headerTitle: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   title: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '600',
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   headerActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   // Login button style (shown when not authenticated)
//   loginButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 20,
//     gap: 8,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   notificationButton: {
//     position: 'relative',
//     marginRight: 12,
//     padding: 4,
//   },
//   notificationBadge: {
//     position: 'absolute',
//     top: -2,
//     right: -2,
//     backgroundColor: '#FF6B6B',
//   },
//   profileButton: {
//     marginLeft: 4,
//     padding: 4,
//   },
//   avatar: {
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//   },
//   avatarText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   menu: {
//     marginTop: 40,
//   },
//   menuContent: {
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 8,
//     width: 250,
//   },
//   menuHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     backgroundColor: '#f8f9fa',
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   menuAvatar: {
//     backgroundColor: '#667eea',
//   },
//   menuAvatarText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   menuUserInfo: {
//     marginLeft: 12,
//     flex: 1,
//   },
//   menuUserName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   menuUserEmail: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   menuDivider: {
//     marginVertical: 4,
//   },
//   menuItemText: {
//     fontSize: 14,
//     color: '#333',
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   logoutText: {
//     color: '#FF6B6B',
//   },
//   bottomNav: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     paddingVertical: 8,
//     paddingHorizontal: 4,
//     marginTop: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 5,
//   },
//   navItem: {
//     alignItems: 'center',
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     borderRadius: 12,
//     minWidth: 60,
//   },
//   navItemActive: {
//     backgroundColor: 'rgba(102, 126, 234, 0.1)',
//   },
//   navText: {
//     fontSize: 10,
//     color: '#999',
//     marginTop: 4,
//     fontWeight: '500',
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
//   navTextActive: {
//     color: '#667eea',
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'flex-start',
//   },
//   modalBackground: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//     padding: 20,
//     paddingTop: 60,
//   },
//   modalTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#333',
//     fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
//   },
// });

// export default Header;


// src/components/Header.js - FIXED VERSION
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Modal,
  Platform,
} from 'react-native';
import {
  Text,
  Avatar,
  IconButton,
  Menu,
  Divider,
  Badge,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useAuth } from 'src/contexts/AuthContext';
import { useRouter, usePathname } from 'expo-router';

const Header = ({ title = 'Dashboard', showBackButton = false }) => {
  const { user, userData, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [notifications] = useState(3);

  const getUserInitials = () => {
    if (userData?.firstName && userData?.lastName) {
      return `${userData.firstName.charAt(0)}${userData.lastName.charAt(0)}`.toUpperCase();
    } else if (userData?.displayName) {
      return userData.displayName.charAt(0).toUpperCase();
    } else if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  // Logout handler using Expo Router
  const handleDirectLogout = async () => {
    console.log('🔄 DIRECT LOGOUT CLICKED');
    
    try {
      console.log('📞 Calling logout() from AuthContext...');
      const result = await logout();
      console.log('📝 Logout result:', result);
      
      if (result.success) {
        console.log('🎉 Logout successful, navigating to Login');
        // Use Expo Router to navigate
        router.replace('/login');
      }
    } catch (error) {
      console.error('❌ Logout error:', error);
    }
  };

  // Login handler - navigates to Login screen
  const handleLoginPress = () => {
    console.log('🔑 Login button pressed');
    router.push('/login');
  };

  const handleNotificationPress = () => {
    router.push('/notifications');
    setVisible(false);
  };

  const handleProfilePress = () => {
    router.push('/(auth)/profile');
    setMenuVisible(false);
  };

  const handleSettingsPress = () => {
    router.push('/settings');
    setMenuVisible(false);
  };

  // Define navigation items with Expo Router paths
  const navItems = [
    { id: 'home', icon: 'home', label: 'Home', route: '/' },
    { id: 'Members', icon: 'dumbbell', label: 'Members', route: '/listpage' },
    { id: 'schedule', icon: 'calendar', label: 'Schedule', route: '/schedule' },
    { id: 'progress', icon: 'chart-line', label: 'Progress', route: '/progress' },
    { id: 'nutrition', icon: 'food-apple', label: 'Nutrition', route: '/nutrition' },
  ];

  // Get active item based on current pathname
  const getActiveItem = () => {
    const item = navItems.find(item => {
      // Check if current pathname matches the route
      if (item.route === '/') {
        return pathname === '/';
      }
      return pathname.includes(item.route);
    });
    return item ? item.id : 'home';
  };

  const activeItem = getActiveItem();

  // =============================================
  // DIFFERENT HEADER CONTENT BASED ON AUTH STATE
  // =============================================

  // If user is NOT authenticated, show simplified header with Login button
  if (!user) {
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor="#667eea" />
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerContainer}
        >
          <View style={styles.header}>
            {/* Logo */}
            <TouchableOpacity
              style={styles.logoContainer}
              onPress={() => router.push('/')}
            >
              <MaterialCommunityIcons name="dumbbell" size={28} color="white" />
              <Text style={styles.logoText}>EMSI GYM</Text>
            </TouchableOpacity>

            {/* Title */}
            <View style={styles.headerTitle}>
              <Text style={styles.title}>{title}</Text>
            </View>

            {/* Login Button (when not authenticated) */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLoginPress}
            >
              <Ionicons name="log-in-outline" size={20} color="white" />
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </>
    );
  }

  // =============================================
  // USER IS AUTHENTICATED - SHOW FULL HEADER
  // =============================================
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.headerContainer}
      >
        <View style={styles.header}>
          {showBackButton ? (
            <IconButton
              icon="arrow-left"
              iconColor="white"
              size={24}
              onPress={() => router.back()}
              style={styles.backButton}
            />
          ) : (
            <TouchableOpacity
              style={styles.logoContainer}
              onPress={() => router.push('/')}
            >
              <MaterialCommunityIcons name="dumbbell" size={28} color="white" />
              <Text style={styles.logoText}>EMSI GYM</Text>
            </TouchableOpacity>
          )}

          <View style={styles.headerTitle}>
            <Text style={styles.title}>{title}</Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={handleNotificationPress}
            >
              <Ionicons name="notifications-outline" size={24} color="white" />
              {notifications > 0 && (
                <Badge 
                  size={16} 
                  style={styles.notificationBadge}
                  visible={notifications > 0}
                >
                  {notifications > 9 ? '9+' : notifications}
                </Badge>
              )}
            </TouchableOpacity>

            <Menu
              visible={menuVisible}
              onDismiss={() => setMenuVisible(false)}
              anchor={
                <TouchableOpacity
                  style={styles.profileButton}
                  onPress={() => setMenuVisible(true)}
                >
                  <Avatar.Text
                    size={36}
                    label={getUserInitials()}
                    style={styles.avatar}
                    labelStyle={styles.avatarText}
                  />
                </TouchableOpacity>
              }
              contentStyle={styles.menuContent}
              style={styles.menu}
            >
              <View style={styles.menuHeader}>
                <Avatar.Text
                  size={50}
                  label={getUserInitials()}
                  style={styles.menuAvatar}
                  labelStyle={styles.menuAvatarText}
                />
                <View style={styles.menuUserInfo}>
                  <Text style={styles.menuUserName} numberOfLines={1}>
                    {userData?.firstName && userData?.lastName 
                      ? `${userData.firstName} ${userData.lastName}`
                      : userData?.displayName || user?.email || 'User'
                    }
                  </Text>
                  <Text style={styles.menuUserEmail} numberOfLines={1}>
                    {user?.email || 'No email'}
                  </Text>
                </View>
              </View>
              <Divider style={styles.menuDivider} />
              <Menu.Item
                leadingIcon="account"
                onPress={()=>router.push('/profile')}
                title="Profile"
                titleStyle={styles.menuItemText}
              />
              <Menu.Item
                leadingIcon="cog"
                onPress={handleSettingsPress}
                title="Settings"
                titleStyle={styles.menuItemText}
              />
              <Menu.Item
                leadingIcon="help-circle"
                onPress={() => {
                  setMenuVisible(false);
                  router.push('/help');
                }}
                title="Help & Support"
                titleStyle={styles.menuItemText}
              />
              <Divider style={styles.menuDivider} />
              <Menu.Item
                leadingIcon="logout"
                onPress={handleDirectLogout}
                title="Logout"
                titleStyle={[styles.menuItemText, styles.logoutText]}
              />
            </Menu>
          </View>
        </View>

        {/* Bottom Navigation Bar - Only show when user is authenticated */}
        {user && (
          <View style={styles.bottomNav}>
            {navItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.navItem,
                  activeItem === item.id && styles.navItemActive,
                ]}
                onPress={() => {
                  if (activeItem !== item.id) {
                    router.push(item.route);
                  }
                }}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={24}
                  color={activeItem === item.id ? '#667eea' : '#999'}
                />
                <Text
                  style={[
                    styles.navText,
                    activeItem === item.id && styles.navTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </LinearGradient>

      {/* Search Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackground}
            activeOpacity={1}
            onPress={() => setVisible(false)}
          />
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Search</Text>
            {/* Add search functionality here */}
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1000,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backButton: {
    margin: 0,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  headerTitle: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // Login button style (shown when not authenticated)
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  notificationButton: {
    position: 'relative',
    marginRight: 12,
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FF6B6B',
  },
  profileButton: {
    marginLeft: 4,
    padding: 4,
  },
  avatar: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  menu: {
    marginTop: 40,
  },
  menuContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 8,
    width: 250,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 8,
  },
  menuAvatar: {
    backgroundColor: '#667eea',
  },
  menuAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  menuUserInfo: {
    marginLeft: 12,
    flex: 1,
  },
  menuUserName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  menuUserEmail: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  menuDivider: {
    marginVertical: 4,
  },
  menuItemText: {
    fontSize: 14,
    color: '#333',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  logoutText: {
    color: '#FF6B6B',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    minWidth: 60,
  },
  navItemActive: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
  },
  navText: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  navTextActive: {
    color: '#667eea',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    padding: 20,
    paddingTop: 60,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
});

export default Header;
