import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  Linking
} from "react-native";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { logout } from "../../redux/slice/authSlice";
import { router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          dispatch(logout());
          router.replace("/login");
        },
      },
    ]);
  };

  const openWhatsApp = async () => {
  const phoneNumber = '918870985683'; // country code +91
  const url = `https://wa.me/${phoneNumber}`;

  const supported = await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert('WhatsApp not installed');
  }
};

  const MenuItem = ({ icon, title, badge, onPress }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.leftRow}>
        {icon}
        <Text style={styles.menuText}>{title}</Text>
      </View>

      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {token ? (
        <>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.profileRow}>
              <Ionicons name="person-outline" size={26} color="#1f5d7a" />

              <View style={{ marginLeft: 15 }}>
                <Text style={styles.userName}>{user?.name || "Admin"}</Text>
                <Text style={styles.userEmail}>
                  {user?.email || "admin@gmail.com"}
                </Text>
              </View>
            </View>
          </View>

          {/* Menu Items */}
          <MenuItem
            title="Order"
            badge="1"
            icon={<Feather name="box" size={22} color="#1f5d7a" />}
          />

          <MenuItem
            title="Cart"
            icon={
              <Ionicons name="cart-outline" size={24} color="#1f5d7a" />
            }
          />

          <MenuItem
            title="Coupons"
            icon={<Feather name="tag" size={22} color="#1f5d7a" />}
          />

          <MenuItem
            title="Favourites"
            icon={<AntDesign name="hearto" size={22} color="#1f5d7a" />}
          />

          <MenuItem
            title="Rewards"
            icon={
              <MaterialCommunityIcons
                name="seal-outline"
                size={22}
                color="#1f5d7a"
              />
            }
          />

          <MenuItem
            title="Reviews"
            onPress={() => router.push("/reviewpage")}
            icon={<Ionicons name="information-circle-outline" size={22} color="#1f5d7a" />}
          />

          <MenuItem
            title="About Us"
            onPress={() => router.push("/aboutpage")}
            icon={
              <Ionicons
                name="information-circle-outline"
                size={22}
                color="#1f5d7a"
              />
            }
          />

          <MenuItem
            title="Whatsapp"
            onPress={openWhatsApp}
            icon={
              <Ionicons
                name="chatbubble-outline"
                size={22}
                color="#1f5d7a"
              />
            }
          />

          <MenuItem
            title="Contact"
            onPress={() => router.push("/contactDetails")}
            icon={<Feather name="phone-call" size={22} color="#1f5d7a" />}
          />

          {/* Logout */}
          {/* <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <View style={styles.leftRow}>
              <MaterialCommunityIcons
                name="logout"
                size={24}
                color="#ff4d3d"
              />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </TouchableOpacity> */}

          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
             <View style={styles.leftRow}>
              <MaterialCommunityIcons
                name="logout"
                size={24}
                color="#ff4d3d"
              />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </TouchableOpacity>
        </>
      ) : (
      
           <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>
            Please login to view your profile
          </Text>
          <TouchableOpacity 
            style={[styles.checkoutBtn, { marginTop: 20, width: '60%' }]}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.checkoutText}>Login</Text>
          </TouchableOpacity>
        </View>
        
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingTop: 15,
    marginTop: 40,
  },

  profileCard: {
    backgroundColor: "#dceef6",
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1f5d7a",
  },

  userEmail: {
    fontSize: 15,
    color: "#555",
    marginTop: 3,
  },

  menuItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  menuText: {
    fontSize: 16,
    color: "#333",
  },

  badge: {
    backgroundColor: "#f04d3d",
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  logoutBtn: {
    paddingVertical: 18,
    marginTop: 5,
  },

  logoutText: {
    color: "#ff4d3d",
    fontSize: 16,
   
  },

  loginBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 180,
  },

  loginTitle: {
    fontSize: 18,
    marginBottom: 20,
    color: "#555",
  },

  loginBtn: {
    backgroundColor: "#1f5d7a",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  loginBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
   logoutButton: {
    marginTop: "auto",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "red",
    marginBottom: 30,
  },
  // logoutText: {
  //   color: "red",
  //   fontWeight: "bold",
  //   fontSize: 16,
  // },
  
  checkoutBtn: {
    backgroundColor: "#0B4B62",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#0B4B62",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    marginTop: 300,
  },

  emptyText: {
    fontSize: 18,
    color: "#999",
    textAlign: 'center',
  },
});