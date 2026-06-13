import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from "expo-router";

const OrderSummary = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const product = params?.product
    ? JSON.parse(params.product as string)
    : {
        productId: "cake001",
        cakeName: "Red Velvet Cake",
        price: 775,
        weight: "0.5 Kg",
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=200",
        variants: [],
      };

  const [quantity, setQuantity] = useState(product.quantity || 1);

  const [addons, setAddons] = useState(
    product?.variants?.map((item: any) => ({
      ...item,
      qty: 1,
    })) || []
  );

  const increaseQty = () => setQuantity(quantity + 1);

  const decreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseAddon = (index: number) => {
    const updated = [...addons];
    updated[index].qty += 1;
    setAddons(updated);
  };

  const decreaseAddon = (index: number) => {
    const updated = [...addons];
    if (updated[index].qty > 0) {
      updated[index].qty -= 1;
      setAddons(updated);
    }
  };

  const removeAddon = (index: number) => {
    const updated = addons.filter((_: any, i: number) => i !== index);
    setAddons(updated);
  };

  const selectedAddons = addons.filter((item: any) => item.qty > 0);

  const addonsTotal = selectedAddons.reduce(
    (sum: number, item: any) => sum + item.price * item.qty,
    0
  );

  const cakesTotal = product.price * quantity;
  const finalTotal = cakesTotal + addonsTotal;

  const handleDelete = () => {
    Alert.alert("Remove Item", "Do you want to remove this item?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: () => router.push("/tabs"),
      },
    ]);
  };

  const handlePlaceOrder = () => {
    // Pass order data to customer details as a 'Buy Now' order
    router.push({
      pathname: "/customerDetails",
      params: {
        buyNow: "true",
        productId: product.productId,
        cakeName: product.cakeName,
        price: product.price,
        weight: product.weight,
        quantity: quantity,
        addons: JSON.stringify(selectedAddons),
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0B4B62" />
        </TouchableOpacity>
        <Text style={styles.header}>Order Summary</Text>
      </View>

      <Text style={styles.deliveryText}>Express Delivery ⚡</Text>

      {/* Product Card */}
      <View style={styles.cardCake}>
        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{product.cakeName}</Text>
          <Text style={styles.price}>₹ {product.price}</Text>
          <Text style={styles.weight}>Weight: {product.weight}</Text>

          <View style={styles.row}>
            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={decreaseQty}>
                <Ionicons name="remove" size={20} color="#333" />
              </TouchableOpacity>

              <Text style={styles.qty}>{quantity}</Text>

              <TouchableOpacity onPress={increaseQty}>
                <Ionicons name="add" size={20} color="#333" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={handleDelete}>
              <Ionicons name="trash-outline" size={22} color="red" style={styles.delete} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Addons */}
      {addons.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Add-ons Selected</Text>

          {addons.map((item: any, index: number) => (
            <View key={index} style={styles.addonRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.addonName}>{item.name}</Text>
                <Text style={styles.addonPrice}>₹ {item.price}</Text>
              </View>

              <View style={styles.row}>
                <View style={styles.smallQtyBox}>
                  <TouchableOpacity
                    onPress={() => decreaseAddon(index)}
                  >
                    <Ionicons name="remove" size={16} color="#333" />
                  </TouchableOpacity>

                  <Text style={{ marginHorizontal: 8 }}>{item.qty}</Text>

                  <TouchableOpacity
                    onPress={() => increaseAddon(index)}
                  >
                    <Ionicons name="add" size={16} color="#333" />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => removeAddon(index)} style={{ marginLeft: 15 }}>
                  <Ionicons name="close-circle-outline" size={22} color="#999" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Bill Summary */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Bill Summary</Text>

        <View style={styles.billRow}>
          <Text style={styles.billLabel}>Cake Total ({quantity} item)</Text>
          <Text style={styles.billValue}>₹ {cakesTotal}</Text>
        </View>

        {selectedAddons.map((item: any, index: number) => (
          <View key={index} style={styles.billRow}>
            <Text style={styles.billLabel}>
              {item.name} (x{item.qty})
            </Text>
            <Text style={styles.billValue}>₹ {item.price * item.qty}</Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.billRow}>
          <Text style={styles.totalLabel}>Grand Total</Text>
          <Text style={styles.totalValue}>₹ {finalTotal}</Text>
        </View>

        <TouchableOpacity
          style={styles.orderBtn}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.orderText}>PROCEED TO CHECKOUT</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default OrderSummary;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0B4B62",
    marginLeft: 15,
  },
  deliveryText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 15,
    marginLeft: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardCake: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems:"center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 12,
    marginRight: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: '#333',
  },
  price: {
    color: "#0B4B62",
    marginTop: 5,
    fontSize: 19,
    fontWeight: "bold",
  },
  weight: {
    color: "#666",
    marginTop: 4,
    fontSize: 14,
  },
  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#fafafa',
  },
  qty: {
    marginHorizontal: 15,
    fontSize: 16,
    fontWeight: 'bold',
  },
  delete: {
    marginLeft: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 15,
    color: '#0B4B62',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 8,
  },
  addonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    alignItems: 'center',
  },
  addonName: {
    fontSize: 15,
    color: '#333',
  },
  addonPrice: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  smallQtyBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  billLabel: {
    color: '#666',
    fontSize: 14,
  },
  billValue: {
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 10,
  },
  totalLabel: {
    fontWeight: "bold",
    fontSize: 18,
    color: '#333',
  },
  totalValue: {
    fontWeight: "bold",
    fontSize: 20,
    color: '#0B4B62',
  },
  orderBtn: {
    backgroundColor: "#0B4B62",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#0B4B62",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  orderText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});