// // src/components/Header.js
// import React, { useState } from 'react';
// import {
//   View,
//   StyleSheet,
//   TouchableOpacity,
//   Modal,
//   Platform,
//   StatusBar,
//   Alert,
// } from 'react-native';
// import {
//   Text,
//   Avatar,
//   IconButton,
//   Menu,
//   Divider,
//   Badge,
// } from 'react-native-paper';
// import { LinearGradient } from 'expo-linear-gradient';
// import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigation } from '@react-navigation/native';

// const Header = ({ title = 'Dashboard', showBackButton = false }) => {
//   const { user, userData, logout } = useAuth(); // Added logout from context
//   const navigation = useNavigation();
//   const [visible, setVisible] = useState(false);
//   const [menuVisible, setMenuVisible] = useState(false);
//   const [notifications, setNotifications] = useState(3); // Example notification count

//   const getUserInitials = () => {
//     if (!userData?.firstName || !userData?.lastName) return 'U';
//     return `${userData.firstName.charAt(0)}${userData.lastName.charAt(0)}`.toUpperCase();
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

//   const handleLogoutPress = async () => {
//     try {
//       setMenuVisible(false);
      
//       // Show confirmation dialog
//       Alert.alert(
//         'Logout',
//         'Are you sure you want to logout?',
//         [
//           {
//             text: 'Cancel',
//             style: 'cancel',
//           },
//           {
//             text: 'Logout',
//             style: 'destructive',
//             onPress: async () => {
//               // Call logout from AuthContext
//               const result = await logout();
              
//               if (result.success) {
//                 // Navigate to Login screen and reset navigation stack
//                 navigation.reset({
//                   index: 0,
//                   routes: [{ name: 'Login' }],
//                 });
//               } else {
//                 Alert.alert('Logout Failed', result.error || 'An error occurred during logout');
//               }
//             },
//           },
//         ],
//         { cancelable: true }
//       );
//     } catch (error) {
//       console.error('Logout error:', error);
//       Alert.alert('Error', 'An unexpected error occurred');
//     }
//   };

//   const navItems = [
//     { id: 'home', icon: 'home', label: 'Home', screen: 'Home' },
//     { id: 'workout', icon: 'dumbbell', label: 'Workouts', screen: 'Workout' },
//     { id: 'schedule', icon: 'calendar', label: 'Schedule', screen: 'Schedule' },
//     { id: 'progress', icon: 'chart-line', label: 'Progress', screen: 'Progress' },
//     { id: 'nutrition', icon: 'food-apple', label: 'Nutrition', screen: 'Nutrition' },
//   ];

//   const activeItem = 'home'; // You can make this dynamic based on route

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
//               onPress={() => navigation.navigate('Home')}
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
//                 <Badge size={16} style={styles.notificationBadge}>
//                   {notifications}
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
//             >
//               <View style={styles.menuHeader}>
//                 <Avatar.Text
//                   size={50}
//                   label={getUserInitials()}
//                   style={styles.menuAvatar}
//                   labelStyle={styles.menuAvatarText}
//                 />
//                 <View style={styles.menuUserInfo}>
//                   <Text style={styles.menuUserName}>
//                     {userData?.firstName} {userData?.lastName}
//                   </Text>
//                   <Text style={styles.menuUserEmail}>{user?.email}</Text>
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
//                 onPress={handleLogoutPress}
//                 title="Logout"
//                 titleStyle={[styles.menuItemText, styles.logoutText]}
//               />
//             </Menu>
//           </View>
//         </View>

//         {/* Bottom Navigation Bar */}
//         <View style={styles.bottomNav}>
//           {navItems.map((item) => (
//             <TouchableOpacity
//               key={item.id}
//               style={[
//                 styles.navItem,
//                 activeItem === item.id && styles.navItemActive,
//               ]}
//               onPress={() => navigation.navigate(item.screen)}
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
//     paddingTop: Platform.OS === 'ios' ? 50 : 40,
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
//     fontFamily: 'System',
//   },
//   headerTitle: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   title: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '600',
//     fontFamily: 'System',
//   },
//   headerActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   notificationButton: {
//     position: 'relative',
//     marginRight: 12,
//   },
//   notificationBadge: {
//     position: 'absolute',
//     top: -5,
//     right: -5,
//     backgroundColor: '#FF6B6B',
//   },
//   profileButton: {
//     marginLeft: 4,
//   },
//   avatar: {
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//   },
//   avatarText: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   menuContent: {
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 8,
//     marginTop: 40,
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
//   },
//   menuUserEmail: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//   },
//   menuDivider: {
//     marginVertical: 4,
//   },
//   menuItemText: {
//     fontSize: 14,
//     color: '#333',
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
//   },
// });

// export default Header;
// src/components/Header.js
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Platform,
  StatusBar,
  Alert,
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
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const Header = ({ title = 'Dashboard', showBackButton = false }) => {
  const { user, userData, logout } = useAuth();
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [notifications, setNotifications] = useState(3);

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

  const handleNotificationPress = () => {
    navigation.navigate('Notifications');
    setVisible(false);
  };

  const handleProfilePress = () => {
    navigation.navigate('Profile');
    setMenuVisible(false);
  };

  const handleSettingsPress = () => {
    navigation.navigate('Settings');
    setMenuVisible(false);
  };

  const handleLogoutPress = async () => {
    try {
      setMenuVisible(false);
      
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Logout',
            style: 'destructive',
            onPress: async () => {
              // Call logout from AuthContext
              const result = await logout();
              
              if (result.success) {
                console.log('✅ Logout successful, navigating to auth stack');
                // The AuthContext will handle the auth state change
                // No need to manually navigate - RootNavigator will handle this
              } else {
                Alert.alert('Logout Failed', result.error || 'An error occurred during logout');
              }
            },
          },
        ],
        { cancelable: true }
      );
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  const navItems = [
    { id: 'home', icon: 'home', label: 'Home', screen: 'Home' },
    { id: 'workout', icon: 'dumbbell', label: 'Workouts', screen: 'Workout' },
    { id: 'schedule', icon: 'calendar', label: 'Schedule', screen: 'Schedule' },
    { id: 'progress', icon: 'chart-line', label: 'Progress', screen: 'Progress' },
    { id: 'nutrition', icon: 'food-apple', label: 'Nutrition', screen: 'Nutrition' },
  ];

  // Get current route to determine active item
  const getActiveItem = () => {
    // This would ideally come from navigation state
    // For now, default to 'home' or extract from navigation
    return 'home';
  };

  const activeItem = getActiveItem();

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
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            />
          ) : (
            <TouchableOpacity
              style={styles.logoContainer}
              onPress={() => {
                if (navigation.canGoBack()) {
                  navigation.navigate('Home');
                }
              }}
            >
              <MaterialCommunityIcons name="dumbbell" size={28} color="white" />
              <Text style={styles.logoText}>FITPRO</Text>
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
                onPress={handleProfilePress}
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
                  navigation.navigate('Help');
                }}
                title="Help & Support"
                titleStyle={styles.menuItemText}
              />
              <Divider style={styles.menuDivider} />
              <Menu.Item
                leadingIcon="logout"
                onPress={handleLogoutPress}
                title="Logout"
                titleStyle={[styles.menuItemText, styles.logoutText]}
              />
            </Menu>
          </View>
        </View>

        {/* Bottom Navigation Bar */}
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
                  navigation.navigate(item.screen);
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