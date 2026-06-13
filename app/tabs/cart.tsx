import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  Alert,
  SafeAreaView,
} from "react-native";
import axios from "axios";
import { useAppSelector } from "../../redux/hooks";
import { router, useFocusEffect } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

export default function CartScreen() {
  const { token } = useAppSelector((state: any) => state.auth);

  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.EXPO_PUBLIC_API_URL;

  const getAddonTotal = (addons = []) =>
    addons.reduce((sum: number, a: any) => sum + a.price, 0);

  const getItemTotal = (item: any) => {
    const cakeTotal = item.price * item.quantity;
    const addonTotal = getAddonTotal(item.addons) * item.quantity;
    return cakeTotal + addonTotal;
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + getItemTotal(item),
    0
  );

  const fetchCart = async () => {
    if (!token) return;

    try {
      setLoading(true);

      const res = await axios.get(`${API_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setCartItems(res.data.cart.items || []);
      }
    } catch (error) {
      console.log("Cart Fetch Error", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch cart whenever the screen is focused
  useFocusEffect(
    useCallback(() => {
      fetchCart();
    }, [token])
  );

  const increaseQty = (id: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
    // In a real app, you'd also call an API to update the quantity on the server
  };

  const decreaseQty = (id: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
    // In a real app, you'd also call an API to update the quantity on the server
  };

  const removeItem = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCartItems((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      Alert.alert("Error", "Failed to remove item");
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    router.push("/customerDetails"); // Navigate to customer details for checkout
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.product.images?.[0] }}
        style={styles.image}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>
          {item.product.cakeName}
        </Text>

        <Text style={styles.weight}>
          Weight: {item.weight} kg
        </Text>

        {item.addons?.map((addon: any, i: number) => (
          <Text key={i} style={styles.addon}>
            + {addon.name} ₹{addon.price}
          </Text>
        ))}

        <View style={styles.bottomRow}>
          <View style={styles.qtyBox}>
            <TouchableOpacity
              onPress={() => decreaseQty(item._id)}
            >
              <Text style={styles.qtyBtn}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyText}>
              {item.quantity}
            </Text>

            <TouchableOpacity
              onPress={() => increaseQty(item._id)}
            >
              <Text style={styles.qtyBtn}>+</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.price}>
            ₹{getItemTotal(item)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => removeItem(item._id)}
        style={styles.deleteBtn}
      >
        <Feather
          name="trash-2"
          size={20}
          color="red"
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <Text style={styles.headerTitle}>
          My Cart ({cartItems.length})
        </Text>
        {!token && (
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Login</Text>
          </TouchableOpacity>
        )}
      </View> */}

      {/* Body */}
      {!token ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>
            Please login to view your cart
          </Text>
          <TouchableOpacity 
            style={[styles.checkoutBtn, { marginTop: 20, width: '60%' }]}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.checkoutText}>Login</Text>
          </TouchableOpacity>
        </View>
      ) : loading && cartItems.length === 0 ? (
        <View style={styles.emptyBox}>
          <ActivityIndicator
            size="large"
            color="#0B4B62"
          />
        </View>
      ) : cartItems.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="cart-outline" size={80} color="#ccc" />
          <Text style={[styles.emptyText, { marginTop: 10 }]}>
            Your cart is empty
          </Text>
          <TouchableOpacity 
            style={[styles.checkoutBtn, { marginTop: 20, width: '60%' }]}
            onPress={() => router.push("/tabs")}
          >
            <Text style={styles.checkoutText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{
            padding: 15,
          }}
          refreshing={loading}
          onRefresh={fetchCart}
        />
      )}

      {/* Footer */}
      {token && cartItems.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Subtotal
            </Text>
            <Text style={styles.totalPrice}>
              ₹{subtotal}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={handleCheckout}
          >
            <Text style={styles.checkoutText}>
              Proceed to Checkout
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    backgroundColor: "#0B4B62",
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 50, // Added padding for SafeArea
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  card: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: '#333',
  },

  weight: {
    color: "#666",
    marginVertical: 4,
    fontSize: 14,
  },

  addon: {
    fontSize: 12,
    color: "#777",
  },

  bottomRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },

  qtyBtn: {
    fontSize: 20,
    fontWeight: "bold",
    color: '#0B4B62',
    paddingHorizontal: 5,
  },

  qtyText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  price: {
    color: "#0B4B62",
    fontWeight: "bold",
    fontSize: 17,
  },

  deleteBtn: {
    padding: 5,
  },

  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: '#fff',
    paddingBottom: 30,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  totalLabel: {
    fontSize: 18,
    color: '#555',
  },

  totalPrice: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0B4B62",
  },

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
    marginTop: 80,
  },

  emptyText: {
    fontSize: 18,
    color: "#999",
    textAlign: 'center',
  },
});