import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Ionicons } from "@expo/vector-icons";
import {  useRouter } from "expo-router";
 

const ContactPage = () => {
  useEffect(() => {
    // React Native doesn't use window.scrollTo
  }, []);

    const router = useRouter();

  return (
    <View style={styles.container}>
     

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Get in Touch</Text>
          <Text style={styles.subtitle}>
            We're here to make your celebrations even sweeter.
            Reach out to us for any queries, custom orders,
            or just to say hi!
          </Text>
        </View>

        {/* Contact Cards */}
        <View style={styles.contactGrid}>
          {/* Email */}
          <View style={styles.card}>
            <View style={styles.iconWrapper}>
              <Feather name="mail" size={24} color="#0B4B62" />
            </View>
            <Text style={styles.cardTitle}>Email Us</Text>
            <Text style={styles.cardText}>
              Send us your thoughts anytime.
            </Text>
            <Text style={styles.detailValue}>
              support@cakeforest.com
            </Text>
          </View>

          {/* Call */}
          <View style={styles.card}>
            <View style={styles.iconWrapper}>
              <Feather name="phone" size={24} color="#0B4B62" />
            </View>
            <Text style={styles.cardTitle}>Call Us</Text>
            <Text style={styles.cardText}>
              Direct assistance for quick queries.
            </Text>
            <Text style={styles.detailValue}>
              +91 98765 43210
            </Text>
          </View>

          {/* Address */}
          <View style={styles.card}>
            <View style={styles.iconWrapper}>
              <Feather name="map-pin" size={24} color="#0B4B62" />
            </View>
            <Text style={styles.cardTitle}>Visit Us</Text>
            <Text style={styles.cardText}>
              Find us at our flagship bakery.
            </Text>
            <Text style={styles.detailValue}>
              123 Bakery Lane, Cake City, India
            </Text>
          </View>
        </View>

        {/* Support Hours */}
        <View style={styles.timingSection}>
          <Text style={styles.sectionTitle}>Support Hours</Text>

          <View style={styles.timingItem}>
            <Feather name="clock" size={24} color="#0B4B62" />
            <View style={styles.timingInfo}>
              <Text style={styles.timingTitle}>
                Call & Email Support
              </Text>
              <Text style={styles.timingText}>
                8:45 AM - 11:15 PM
              </Text>
            </View>
          </View>

          <View style={styles.timingItem}>
            <Feather name="message-circle" size={24} color="#0B4B62" />
            <View style={styles.timingInfo}>
              <Text style={styles.timingTitle}>
                WhatsApp Support
              </Text>
              <Text style={styles.timingText}>
                9:00 AM - 11:00 PM
              </Text>
            </View>
          </View>

          <View style={styles.timingItem}>
            <Feather name="calendar" size={24} color="#0B4B62" />
            <View style={styles.timingInfo}>
              <Text style={styles.timingTitle}>
                Availability
              </Text>
              <Text style={styles.timingText}>
                Available All 7 Days
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
       
       
    </View>
  );
};

export default ContactPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 40,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

   backBtn: {
    position: "absolute",
    top: 15,
    left: 20,
    zIndex: 10,
    backgroundColor: "#0B4B62",
    padding: 8,
    borderRadius: 20,
  },

  headerSection: {
    marginBottom: 25,
    marginTop: 30,
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0B4B62',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: '#0000',
    textAlign: 'center',
    lineHeight: 22,
  },

  contactGrid: {
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
  },

  iconWrapper: {
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    color: '#0B4B62',
  },

  cardText: {
    fontSize: 14,
    color: '#000',
    marginBottom: 8,
  },

  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },

  timingSection: {
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#222',
  },

  timingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },

  timingInfo: {
    marginLeft: 15,
  },

  timingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B4B62',
  },

  timingText: {
    fontSize: 14,
    color: '#0000',
    marginTop: 4,
  },
});