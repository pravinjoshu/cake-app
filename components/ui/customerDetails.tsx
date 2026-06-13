import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import axios from "axios";
import { useAppSelector } from "../../redux/hooks";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const CustomerDetails = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { token, user } = useAppSelector((state) => state.auth);

  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [fetchingCart, setFetchingCart] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    phone: "",
    email: user?.email || "",
    whatsapp: "",
    flatNo: "",
    street: "",
    city: "",
    pincode: "",
    landmark: "",
    wishesOnCake: "",
    instructions: "",
    paymentMethod: "cod",
  });

  const [deliveryDate, setDeliveryDate] = useState(new Date());
  const [showDate, setShowDate] = useState(false);

  const isBuyNow = params.buyNow === "true";

  useEffect(() => {
    if (!token) {
      Alert.alert("Error", "Please login to proceed");
      router.replace("/login");
      return;
    }

    if (isBuyNow) {
      // Handle single item buy now
      const item = {
        _id: params.productId,
        cakeName: params.cakeName,
        weight: params.weight,
        quantity: Number(params.quantity) || 1,
        price: Number(params.price),
        addons: params.addons ? JSON.parse(params.addons as string) : [],
      };
      setCartItems([item]);
    } else {
      // Fetch cart items for regular checkout
      fetchCart();
    }
  }, [token]);

  const fetchCart = async () => {
    try {
      setFetchingCart(true);
      const res = await axios.get(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setCartItems(res.data.cart.items || []);
      }
    } catch (error) {
      console.log("Fetch Cart Error:", error);
      Alert.alert("Error", "Failed to fetch cart items");
    } finally {
      setFetchingCart(false);
    }
  };

  const getAddonTotal = (addons = []) =>
    addons.reduce((sum: number, a: any) => sum + (a.price || 0), 0);

  const getItemTotal = (item: any) => {
    const price = item.price || item.product?.price || 0;
    const cakeTotal = price * item.quantity;
    const addonTotal = getAddonTotal(item.addons) * item.quantity;
    return cakeTotal + addonTotal;
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + getItemTotal(item),
    0
  );

  const deliveryCharge = 50;
  const totalAmount = subtotal + deliveryCharge;

  const handleChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = async () => {
    if (!formData.fullName || !formData.phone || !formData.street) {
      Alert.alert("Error", "Please fill required fields (Name, Phone, Street)");
      return;
    }

    try {
      setLoading(true);

      // 1️⃣ Save Customer Details
      await axios.post(
        `${API_URL}/details`,
        {
          userId: user?._id,
          ...formData,
          deliveryDate: deliveryDate.toISOString(),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // 2️⃣ Prepare Order Payload
      const orderPayload = {
        userId: user?._id,
        cartItems: cartItems.map((item) => ({
          productId: item.productId || item.product?._id || item._id,
          cakeName: item.cakeName || item.product?.cakeName,
          weight: item.weight,
          quantity: item.quantity,
          price: item.price || item.product?.price,
          addons: item.addons || [],
          nameOnCake: formData.wishesOnCake,
        })),

        deliveryDetails: {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          whatsapp: formData.whatsapp,
          address: {
            flatNo: formData.flatNo,
            street: formData.street,
            landmark: formData.landmark,
            city: formData.city,
            pincode: formData.pincode,
          },
          instructions: formData.instructions,
        },

        deliveryDate: deliveryDate.toISOString(),
        wishesOnCake: formData.wishesOnCake,
        paymentMethod: formData.paymentMethod,
        totalAmount: totalAmount,
        finalAmount: totalAmount,
        deliveryCharge: deliveryCharge,
        isPaid: false,
      };

      // 3️⃣ Place Order
      const response = await axios.post(
        `${API_URL}/orders`,
        orderPayload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.success) {
        Alert.alert("Success", "Order placed successfully!", [
          { text: "OK", onPress: () => router.replace("/tabs") }
        ]);
      }
    } catch (error: any) {
      console.log("Order Error:", error?.response?.data || error.message);
      Alert.alert("Error", error?.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (fetchingCart) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#0e4d65" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0e4d65" />
        </TouchableOpacity>
        <Text style={styles.header}>Checkout</Text>
      </View>

      {/* Order Summary Summary */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        {cartItems.map((item, index) => (
          <View key={index} style={styles.summaryItem}>
            <Text style={styles.itemText}>
              {item.cakeName || item.product?.cakeName} ({item.quantity} x ₹{item.price || item.product?.price})
            </Text>
            <Text style={styles.itemPrice}>₹{getItemTotal(item)}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>₹{subtotal}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.totalLabel}>Delivery Charge</Text>
          <Text style={styles.totalValue}>₹{deliveryCharge}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.totalLabel, { fontWeight: 'bold' }]}>Grand Total</Text>
          <Text style={[styles.totalValue, { color: '#0e4d65', fontSize: 18 }]}>₹{totalAmount}</Text>
        </View>
      </View>

      {/* Customer Info */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Contact Details</Text>
        <Input
          icon="person-outline"
          placeholder="Full Name *"
          value={formData.fullName}
          onChangeText={(v) => handleChange("fullName", v)}
        />
        <Input
          icon="call-outline"
          placeholder="Phone Number *"
          keyboardType="numeric"
          value={formData.phone}
          onChangeText={(v) => handleChange("phone", v)}
        />
        <Input
          icon="mail-outline"
          placeholder="Email Address"
          value={formData.email}
          onChangeText={(v) => handleChange("email", v)}
        />
        <Input
          icon="logo-whatsapp"
          placeholder="WhatsApp Number"
          keyboardType="numeric"
          value={formData.whatsapp}
          onChangeText={(v) => handleChange("whatsapp", v)}
        />
      </View>

      {/* Delivery */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Delivery Schedule</Text>
        <TouchableOpacity
          style={styles.dateBox}
          onPress={() => setShowDate(true)}
        >
          <Ionicons name="calendar-outline" size={20} color="#0e4d65" />
          <Text style={styles.dateText}>
            Delivery Date: {deliveryDate.toDateString()}
          </Text>
        </TouchableOpacity>

        {showDate && (
          <DateTimePicker
            value={deliveryDate}
            mode="date"
            minimumDate={new Date()}
            display="default"
            onChange={(e, date) => {
              setShowDate(false);
              if (date) setDeliveryDate(date);
            }}
          />
        )}

        <Input
          icon="gift-outline"
          placeholder="Wishes on Cake (e.g. Happy Birthday John)"
          value={formData.wishesOnCake}
          onChangeText={(v) => handleChange("wishesOnCake", v)}
        />
      </View>

      {/* Address */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <Input
          icon="home-outline"
          placeholder="Flat / House / Door No *"
          value={formData.flatNo}
          onChangeText={(v) => handleChange("flatNo", v)}
        />
        <Input
          icon="location-outline"
          placeholder="Street / Area Name *"
          value={formData.street}
          onChangeText={(v) => handleChange("street", v)}
        />
        <Input
          icon="business-outline"
          placeholder="City *"
          value={formData.city}
          onChangeText={(v) => handleChange("city", v)}
        />
        <Input
          icon="pin-outline"
          placeholder="Pincode *"
          keyboardType="numeric"
          value={formData.pincode}
          onChangeText={(v) => handleChange("pincode", v)}
        />
        <Input
          icon="navigate-outline"
          placeholder="Landmark (Optional)"
          value={formData.landmark}
          onChangeText={(v) => handleChange("landmark", v)}
        />
        <TextInput
          style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
          placeholder="Special Instructions for Delivery"
          multiline
          value={formData.instructions}
          onChangeText={(v) => handleChange("instructions", v)}
        />
      </View>

      {/* Payment */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <TouchableOpacity style={styles.paymentBox}>
          <Ionicons name="cash-outline" size={22} color="#0e4d65" />
          <Text style={styles.paymentText}>Cash on Delivery</Text>
          <Ionicons
            name="checkmark-circle"
            size={22}
            color="#0e4d65"
            style={{ marginLeft: "auto" }}
          />
        </TouchableOpacity>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.submitBtn, loading && { opacity: 0.7 }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitText}>Confirm & Place Order</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const Input = ({ icon, ...props }: any) => (
  <View style={styles.inputWrap}>
    <Ionicons name={icon} size={20} color="#0e4d65" />
    <TextInput style={styles.inputField} {...props} placeholderTextColor="#999" />
  </View>
);

export default CustomerDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0e4d65",
    marginLeft: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#0e4d65",
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 8,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemText: {
    fontSize: 14,
    color: '#555',
    flex: 1,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 15,
    color: '#666',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  inputField: {
    flex: 1,
    paddingVertical: 12,
    marginLeft: 10,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#fff",
    color: '#333',
  },
  dateBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  dateText: {
    marginLeft: 10,
    color: "#333",
    fontWeight: '500',
  },
  paymentBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderWidth: 1.5,
    borderColor: "#0e4d65",
    borderRadius: 14,
    backgroundColor: '#f0f7f9',
  },
  paymentText: {
    marginLeft: 10,
    fontWeight: "700",
    color: "#0e4d65",
  },
  submitBtn: {
    backgroundColor: "#0e4d65",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 50,
    shadowColor: "#0e4d65",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});