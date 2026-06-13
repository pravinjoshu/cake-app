import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Footer() {
  const router = useRouter();

  const openWhatsApp = () => {
    Linking.openURL("https://wa.me/919876543210");
  };

  return (
    <View style={styles.container}>
      <ScrollView>

        {/* 🔹 Links Section */}
        <View style={styles.row}>

          {/* Column 1 */}
          <View style={styles.col}>
            <TouchableOpacity onPress={() => router.push("/about")}>
              <Text style={styles.link}>About Us</Text>
            </TouchableOpacity>

            <Text style={styles.link}>Sell With Us</Text>

            <TouchableOpacity onPress={() => router.push("/couponspage")}>
              <Text style={styles.link}>Coupons & Deals</Text>
            </TouchableOpacity>

            <Text style={styles.link}>Cancellation & Refund</Text>
            <Text style={styles.link}>Terms & Conditions</Text>
          </View>

          {/* Column 2 */}
          <View style={styles.col}>
            <Text style={styles.link}>Media</Text>
            <Text style={styles.link}>Privacy Policy</Text>

            <TouchableOpacity onPress={() => router.push("/reviews")}>
              <Text style={styles.link}>Reviews</Text>
            </TouchableOpacity>

            <Text style={styles.link}>Blogs</Text>
            <Text style={styles.link}>Sitemap</Text>
          </View>

        </View>

        {/* 🔹 App Section */}
        <View style={styles.appSection}>
          <Text style={styles.heading}>
            Simplify Your Gifting Experience
          </Text>

          <View style={styles.qrRow}>
            <Image
              source={{uri:"https://prooftag.net/wp-content/uploads/sites/9/2021/07/QR-Code.png"}}
              style={styles.qr}
            />
            <Image
              source={{uri:"https://prooftag.net/wp-content/uploads/sites/9/2021/07/QR-Code.png"}}
              style={styles.store}
            />
          </View>
        </View>

        {/* 🔹 Social Icons */}
        <Text style={styles.socialTitle}>
          Spread the Love On Social Media
        </Text>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.iconBox}>
            <Ionicons name="logo-facebook" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox}>
            <Ionicons name="logo-twitter" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox}>
            <Ionicons name="logo-youtube" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox}>
            <Ionicons name="logo-instagram" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox} onPress={openWhatsApp}>
            <Ionicons name="logo-whatsapp" size={24} color="white" />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#222",
    padding: 15,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    
  },
//   col: {
//     width: "50%",
//   },
  link: {
    color: "#fff",
    marginBottom: 8,
    fontSize: 13,
  },
  appSection: {
    marginTop: 20,
    marginHorizontal:"auto"
  },
  heading: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign:"center",
  },
  qrRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  qr: {
    width: 80,
    height: 80,
  },
  store: {
    width: 120,
    height: 50,
    resizeMode: "contain",
  },
  socialTitle: {
    color: "#fff",
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal:"auto",
    textAlign:"center",
  },
  socialRow: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  iconBox: {
    backgroundColor: "#444",
    padding: 10,
    borderRadius: 50,
  },
});