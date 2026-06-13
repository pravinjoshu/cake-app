import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

 

const AboutPage = () => {
  return (
    <View style={styles.container}>
       

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587',
          }}
          style={styles.heroSection}
          imageStyle={{ borderRadius: 20 }}
        >
          <View style={styles.overlay}>
            <Text style={styles.heroTitle}>Our Sweet Story</Text>
            <Text style={styles.heroSubtitle}>
              Baking love into every bite since 2015
            </Text>
          </View>
        </ImageBackground>

        {/* Story Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Crafting Memories, One Cake at a Time
          </Text>

          <Text style={styles.paragraph}>
            Welcome to Cake Forest, where passion meets perfection.
            What started as a small home bakery has grown into a
            beloved destination for dessert lovers.
          </Text>

          <Text style={styles.paragraph}>
            At Cake Forest, we believe that a cake is not just a
            dessert; it's a centerpiece of celebration, a symbol
            of love, and a creator of memories.
          </Text>
        </View>

        {/* Values Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What Defines Us</Text>

          <View style={styles.card}>
            <Feather name="heart" size={28} color="#ff4d6d" />
            <Text style={styles.cardTitle}>Baked with Love</Text>
            <Text style={styles.cardText}>
              Every cake is handcrafted with care and attention.
            </Text>
          </View>

          <View style={styles.card}>
            <Feather name="star" size={28} color="#ff4d6d" />
            <Text style={styles.cardTitle}>Premium Quality</Text>
            <Text style={styles.cardText}>
              We use only the finest ingredients.
            </Text>
          </View>

          <View style={styles.card}>
            <Feather name="shield" size={28} color="#ff4d6d" />
            <Text style={styles.cardTitle}>Hygienic Standard</Text>
            <Text style={styles.cardText}>
              Highest cleanliness standards in our kitchen.
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Achievements</Text>

          <View style={styles.statBox}>
            <Feather name="users" size={28} color="#ff4d6d" />
            <Text style={styles.statNumber}>50,000+</Text>
            <Text style={styles.statLabel}>Happy Customers</Text>
          </View>

          <View style={styles.statBox}>
            <Feather name="coffee" size={28} color="#ff4d6d" />
            <Text style={styles.statNumber}>200+</Text>
            <Text style={styles.statLabel}>Unique Recipes</Text>
          </View>

          <View style={styles.statBox}>
            <Feather name="award" size={28} color="#ff4d6d" />
            <Text style={styles.statNumber}>10+</Text>
            <Text style={styles.statLabel}>Years Experience</Text>
          </View>
        </View>

        {/* Mission */}
        <View style={styles.missionCard}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.missionText}>
            "To spread happiness through the art of baking,
            providing premium quality cakes that turn every
            occasion into a lifelong memory."
          </Text>
        </View>
      </ScrollView>

      
    </View>
  );
};

export default AboutPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  heroSection: {
    height: 220,
    justifyContent: 'center',
    marginBottom: 25,
  },

  overlay: {
    backgroundColor: 'rgba(0,0,0,0.45)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    padding: 20,
  },

  heroTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
  },

  heroSubtitle: {
    color: '#fff',
    marginTop: 10,
    fontSize: 15,
    textAlign: 'center',
  },

  section: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
    marginBottom: 15,
  },

  paragraph: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#fff5f7',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 6,
    color: '#222',
  },

  cardText: {
    color: '#666',
    lineHeight: 22,
  },

  statBox: {
    backgroundColor: '#fff5f7',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 14,
  },

  statNumber: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ff4d6d',
    marginTop: 8,
  },

  statLabel: {
    color: '#666',
    marginTop: 5,
  },

  missionCard: {
    backgroundColor: '#ffedf1',
    padding: 22,
    borderRadius: 20,
    marginBottom: 30,
  },

  missionText: {
    fontSize: 16,
    color: '#444',
    lineHeight: 25,
    fontStyle: 'italic',
  },
});