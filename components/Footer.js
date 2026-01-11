// src/components/Footer.js
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Linking,
} from 'react-native';
import {
  Text,
  IconButton,
  Divider,
  Button,
} from 'react-native-paper';
import { MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';

const Footer = () => {
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const quickActions = [
    {
      id: 1,
      icon: 'plus',
      label: 'New Workout',
      color: '#FF6B6B',
      action: () => console.log('New Workout'),
      roout
    },
    {
      id: 2,
      icon: 'calendar-plus',
      label: 'Schedule',
      color: '#4ECDC4',
      action: () => console.log('Schedule Class'),
    },
    {
      id: 3,
      icon: 'food-apple',
      label: 'Log Meal',
      color: '#96CEB4',
      action: () => console.log('Log Meal'),
    },
    {
      id: 4,
      icon: 'weight-lifter',
      label: 'Quick Log',
      color: '#45B7D1',
      action: () => console.log('Quick Log'),
    },
  ];

  const socialLinks = [
    { id: 1, icon: 'instagram', url: 'https://instagram.com', color: '#E1306C' },
    { id: 2, icon: 'facebook', url: 'https://facebook.com', color: '#1877F2' },
    { id: 3, icon: 'twitter', url: 'https://twitter.com', color: '#1DA1F2' },
    { id: 4, icon: 'youtube', url: 'https://youtube.com', color: '#FF0000' },
  ];

  const contactInfo = [
    { id: 1, icon: 'phone', label: 'Call Us', value: '+1 (555) 123-4567' },
    { id: 2, icon: 'email', label: 'Email', value: 'support@fitpro.com' },
    { id: 3, icon: 'map-marker', label: 'Location', value: '123 Fitness St, City' },
    { id: 4, icon: 'clock', label: 'Hours', value: 'Mon-Sun: 5AM-11PM' },
  ];

  const handleSocialPress = (url) => {
    Linking.openURL(url).catch((err) =>
      console.error('Failed to open URL:', err)
    );
  };

  const handleCallPress = () => {
    Linking.openURL('tel:+15551234567').catch((err) =>
      console.error('Failed to make call:', err)
    );
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:support@fitpro.com').catch((err) =>
      console.error('Failed to open email:', err)
    );
  };

  return (
    <>
      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowQuickActions(true)}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name="plus" size={28} color="white" />
      </TouchableOpacity>

      {/* Main Footer */}
      <View style={styles.footer}>
        <View style={styles.footerContent}>
          {/* Quick Links */}
          <View style={styles.footerSection}>
            <Text style={styles.sectionTitle}>Quick Links</Text>
            <TouchableOpacity style={styles.footerLink}>
              <Text style={styles.linkText}>About Us</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerLink}>
              <Text style={styles.linkText}>Membership</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerLink}>
              <Text style={styles.linkText}>Personal Training</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.footerLink}>
              <Text style={styles.linkText}>Group Classes</Text>
            </TouchableOpacity>
          </View>

          {/* Contact Info */}
          <View style={styles.footerSection}>
            <Text style={styles.sectionTitle}>Contact</Text>
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => setShowContactModal(true)}
            >
              <MaterialCommunityIcons
                name="information-outline"
                size={20}
                color="#667eea"
              />
              <Text style={styles.contactText}>Contact Information</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactItem} onPress={handleCallPress}>
              <MaterialCommunityIcons name="phone" size={20} color="#667eea" />
              <Text style={styles.contactText}>Emergency Contact</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
              <MaterialCommunityIcons name="email" size={20} color="#667eea" />
              <Text style={styles.contactText}>Support Email</Text>
            </TouchableOpacity>
          </View>

          {/* Social Media */}
          <View style={styles.footerSection}>
            <Text style={styles.sectionTitle}>Follow Us</Text>
            <View style={styles.socialContainer}>
              {socialLinks.map((social) => (
                <TouchableOpacity
                  key={social.id}
                  style={[styles.socialButton, { backgroundColor: social.color }]}
                  onPress={() => handleSocialPress(social.url)}
                >
                  <FontAwesome5 name={social.icon} size={18} color="white" />
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.copyright}>
              © 2024 FITPRO Gym App. All rights reserved.
            </Text>
          </View>
        </View>

        {/* Bottom Bar */}
        <View style={styles.bottomBar}>
          <Text style={styles.bottomText}>
            Stay Fit • Stay Healthy • Stay Motivated
          </Text>
        </View>
      </View>

      {/* Quick Actions Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showQuickActions}
        onRequestClose={() => setShowQuickActions(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowQuickActions(false)}
        >
          <View style={styles.quickActionsContainer}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionItem}
                onPress={() => {
                  action.action();
                  setShowQuickActions(false);
                }}
              >
                <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                  <MaterialCommunityIcons
                    name={action.icon}
                    size={24}
                    color="white"
                  />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Contact Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showContactModal}
        onRequestClose={() => setShowContactModal(false)}
      >
        <View style={styles.contactModalOverlay}>
          <View style={styles.contactModalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Contact Information</Text>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setShowContactModal(false)}
              />
            </View>
            <Divider />
            <ScrollView style={styles.contactList}>
              {contactInfo.map((item) => (
                <View key={item.id} style={styles.contactModalItem}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={24}
                    color="#667eea"
                  />
                  <View style={styles.contactModalInfo}>
                    <Text style={styles.contactModalLabel}>{item.label}</Text>
                    <Text style={styles.contactModalValue}>{item.value}</Text>
                  </View>
                  {(item.id === 1 || item.id === 2) && (
                    <Button
                      mode="outlined"
                      compact
                      onPress={item.id === 1 ? handleCallPress : handleEmailPress}
                    >
                      {item.id === 1 ? 'Call' : 'Email'}
                    </Button>
                  )}
                </View>
              ))}
            </ScrollView>
            <View style={styles.modalFooter}>
              <Button
                mode="contained"
                onPress={() => setShowContactModal(false)}
                style={styles.closeButton}
              >
                Close
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
  },
  footerSection: {
    flex: 1,
    minWidth: 150,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    fontFamily: 'System',
  },
  footerLink: {
    paddingVertical: 6,
  },
  linkText: {
    color: '#ccc',
    fontSize: 14,
    fontFamily: 'System',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  contactText: {
    color: '#ccc',
    fontSize: 14,
    marginLeft: 10,
    fontFamily: 'System',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  copyright: {
    color: '#777',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'System',
  },
  bottomBar: {
    backgroundColor: '#111',
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  bottomText: {
    color: '#999',
    fontSize: 12,
    fontFamily: 'System',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1000,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: 300,
  },
  quickActionItem: {
    alignItems: 'center',
    margin: 15,
    width: 100,
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  contactModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  contactModalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  contactList: {
    padding: 20,
  },
  contactModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  contactModalInfo: {
    flex: 1,
    marginLeft: 15,
  },
  contactModalLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  contactModalValue: {
    fontSize: 16,
    color: '#333',
    marginTop: 2,
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  closeButton: {
    borderRadius: 10,
  },
});

export default Footer;