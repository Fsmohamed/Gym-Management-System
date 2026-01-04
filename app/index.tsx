import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  Appearance,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {useFonts} from 'expo-font';
import { Colors } from '@/constants/theme';



const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const colorScheme=Appearance.getColorScheme();
  const theme= colorScheme==='dark'?Colors.dark:Colors.light;
  const [activeTab, setActiveTab] = useState('overview');

  // Featured Classes
  const featuredClasses = [
    {
      id: 1,
      title: 'High Intensity Training',
      instructor: 'Sarah Johnson',
      time: '6:00 PM',
      capacity: '85%',
      color: '#FF6B6B',
      icon: 'fitness',
    },
    {
      id: 2,
      title: 'Yoga & Meditation',
      instructor: 'Michael Chen',
      time: '7:30 AM',
      capacity: '92%',
      color: '#4ECDC4',
      icon: 'leaf',
    },
    {
      id: 3,
      title: 'Boxing Fundamentals',
      instructor: 'Marcus Lee',
      time: '5:00 PM',
      capacity: '78%',
      color: '#FFD166',
      icon: 'boxing-glove',
    },
  ];

  // Quick Stats
  const quickStats = [
    { id: 1, label: 'Active Members', value: '892', icon: 'people', color: '#3B82F6' },
    { id: 2, label: 'Classes Today', value: '18', icon: 'calendar', color: '#10B981' },
    { id: 3, label: 'Equipment Free', value: '24', icon: 'barbell', color: '#8B5CF6' },
    { id: 4, label: 'Trainers Online', value: '12', icon: 'person', color: '#F59E0B' },
  ];

  // Featured Members
  const featuredMembers = [
    { id: 1, name: 'Alex Turner', streak: '45 days', avatarColor: '#FF6B6B' },
    { id: 2, name: 'Emma Wilson', streak: '32 days', avatarColor: '#4ECDC4' },
    { id: 3, name: 'David Park', streak: '67 days', avatarColor: '#FFD166' },
    { id: 4, name: 'Lisa Rodriguez', streak: '28 days', avatarColor: '#8B5CF6' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Welcome */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.username}>Admin!</Text>
            <Text style={styles.date}>Friday, January 3</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#333" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Gym Status Card */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.statusCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.statusContent}>
            <View>
              <Text style={styles.statusTitle}>Gym Status</Text>
              <Text style={styles.statusSubtitle}>Open • Closes at 10 PM</Text>
              <View style={styles.statusIndicator}>
                <View style={[styles.statusDot, { backgroundColor: '#10B981' }]} />
                <Text style={styles.statusText}>324 members active</Text>
              </View>
            </View>
            <View style={styles.statusIcon}>
              <FontAwesome5 name="dumbbell" size={40} color="white" />
            </View>
          </View>
        </LinearGradient>

        {/* Quick Stats Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
          <View style={styles.statsGrid}>
            {quickStats.map((stat) => (
              <View key={stat.id} style={styles.statItem}>
                <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}20` }]}>
                  <Ionicons name={stat.icon} size={24} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Tabs for Overview/Classes/Members */}
        <View style={styles.tabContainer}>
          {['overview', 'classes', 'members'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Featured Classes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Classes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.classesScroll}>
            {featuredClasses.map((classItem) => (
              <TouchableOpacity key={classItem.id} style={styles.classCard}>
                <LinearGradient
                  colors={[classItem.color, `${classItem.color}DD`]}
                  style={styles.classGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.classHeader}>
                    <FontAwesome5 name={classItem.icon} size={24} color="white" />
                    <View style={styles.capacityBadge}>
                      <Text style={styles.capacityText}>{classItem.capacity}</Text>
                    </View>
                  </View>
                  <Text style={styles.classTitle}>{classItem.title}</Text>
                  <View style={styles.classDetails}>
                    <View style={styles.classDetail}>
                      <Ionicons name="person" size={16} color="rgba(255,255,255,0.8)" />
                      <Text style={styles.classDetailText}>{classItem.instructor}</Text>
                    </View>
                    <View style={styles.classDetail}>
                      <Ionicons name="time" size={16} color="rgba(255,255,255,0.8)" />
                      <Text style={styles.classDetailText}>{classItem.time}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.joinButton}>
                    <Text style={styles.joinButtonText}>Join Class</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Membership Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Membership Progress</Text>
          <LinearGradient
            colors={['#fdfcfb', '#e2d1c3']}
            style={styles.progressCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.progressContent}>
              <View>
                <Text style={styles.progressTitle}>Monthly Target</Text>
                <Text style={styles.progressSubtitle}>1248 / 1500 members</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '83%' }]} />
                </View>
                <Text style={styles.progressPercentage}>83% complete</Text>
              </View>
              <View style={styles.progressIcon}>
                <Ionicons name="trophy" size={40} color="#8B5CF6" />
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Streak Leaders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Streak Leaders</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View Ranking</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.streakGrid}>
            {featuredMembers.map((member, index) => (
              <View key={member.id} style={styles.memberCard}>
                <View style={styles.memberHeader}>
                  <View style={[styles.avatar, { backgroundColor: member.avatarColor }]}>
                    <Text style={styles.avatarText}>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                  </View>
                  {index === 0 && (
                    <View style={styles.crown}>
                      <Ionicons name="trophy" size={16} color="#FFD700" />
                    </View>
                  )}
                </View>
                <Text style={styles.memberName}>{member.name}</Text>
                <View style={styles.streakContainer}>
                  <Ionicons name="flame" size={14} color="#FF6B6B" />
                  <Text style={styles.streakText}>{member.streak} streak</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {[
              { title: 'Check-in Member', icon: 'qr-code', color: '#3B82F6' },
              { title: 'New Membership', icon: 'person-add', color: '#10B981' },
              { title: 'Schedule Class', icon: 'calendar', color: '#8B5CF6' },
              { title: 'Process Payment', icon: 'cash', color: '#F59E0B' },
            ].map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionButton}>
                <View style={[styles.actionIcon, { backgroundColor: `${action.color}20` }]}>
                  <Ionicons name={action.icon} size={24} color={action.color} />
                </View>
                <Text style={styles.actionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bottom Promo */}
        <LinearGradient
          colors={['#FF9A9E', '#FAD0C4']}
          style={styles.promoCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.promoContent}>
            <View>
              <Text style={styles.promoTitle}>🎉 Special Offer!</Text>
              <Text style={styles.promoSubtitle}>New Year, New You</Text>
              <Text style={styles.promoText}>Get 20% off on annual memberships</Text>
            </View>
            <TouchableOpacity style={styles.promoButton}>
              <Text style={styles.promoButtonText}>Learn More</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 14,
    color: '#64748B',
  },
  username: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 4,
  },
  date: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  statusCard: {
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 20,
    padding: 20,
  },
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  statusSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    color: 'white',
  },
  statusIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  seeAll: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: (width - 60) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  statLabel: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#3B82F6',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  activeTabText: {
    color: 'white',
  },
  classesScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  classCard: {
    width: width * 0.7,
    marginRight: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  classGradient: {
    padding: 20,
    borderRadius: 20,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  capacityBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  capacityText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  classTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
  },
  classDetails: {
    marginBottom: 16,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  classDetailText: {
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 8,
    fontSize: 14,
  },
  joinButton: {
    backgroundColor: 'white',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 14,
  },
  progressCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  progressContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: 14,
    color: '#8B5CF6',
    fontWeight: '600',
    marginTop: 8,
  },
  progressIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  memberCard: {
    width: (width - 60) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  memberHeader: {
    position: 'relative',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  crown: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: 'white',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 12,
    textAlign: 'center',
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  streakText: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: (width - 60) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionText: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '500',
    textAlign: 'center',
  },
  promoCard: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 40,
    borderRadius: 20,
    padding: 20,
  },
  promoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  promoSubtitle: {
    fontSize: 16,
    color: '#1E293B',
    marginTop: 4,
  },
  promoText: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  promoButton: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  promoButtonText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 14,
  },
});