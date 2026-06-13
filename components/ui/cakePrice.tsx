import React, { useEffect, useState, memo } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  FlatList,
} from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

// ✅ Backend URL from .env
const API_URL = process.env.EXPO_PUBLIC_API_URL;

// ✅ "http://192.168.1.4:5000/api" → "http://192.168.1.4:5000" base URL
const BASE_URL = API_URL?.replace("/api", "") ?? "";

// ✅ localhost image URL → mobile accessible IP
const fixImageUrl = (url: string) =>
  url?.replace("http://localhost:5000", BASE_URL) ?? "";

// ✅ Card component memo for performance
const CakeCard = memo(({ item, router }: any) => {
  const finalPrice =
    item.discount > 0
      ? Math.round(item.price - (item.price * item.discount) / 100)
      : item.price;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/cakeDetails",
          params: { id: item._id },
        })
      }
    >
      <Image
        source={{ uri: fixImageUrl(item.images?.[0]) }}
        style={styles.image}
      />

      <View style={{ padding: 10 }}>
        <Text style={styles.name}>{item.cakeName}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{finalPrice}</Text>

          {item.discount > 0 && (
            <>
              <Text style={styles.oldPrice}>₹{item.price}</Text>
              <Text style={styles.discount}>{item.discount}% OFF</Text>
            </>
          )}
        </View>

        <Text style={styles.rating}>
          ⭐ {item.averageRating || 0} ({item.totalReviews || 0})
        </Text>
      </View>
    </TouchableOpacity>
  );
});

export default function CakePrice() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const getCakes = async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);
      console.log("API products");
      setProducts(res.data.products.slice(0, 4));
    } catch (error: any) {
      console.log("API Error Full:", error);
      console.log("Message:", error.message);
      console.log("Response:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCakes();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="red" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Bestseller Cakes Online</Text>
      <Text style={styles.subtitle}>Delectably Delicious in Every Layers!</Text>

      {/* ✅ map() use panurom - FlatList inside ScrollView fix */}
      <FlatList
        data={products}
        keyExtractor={(item: any) => item._id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        scrollEnabled={false}
        renderItem={({ item }) => <CakeCard item={item} router={router} />}
      />

      <TouchableOpacity
        style={[
          styles.checkoutBtn,
          { marginTop: 20, marginHorizontal: "auto", width: "50%" },
        ]}
        onPress={() => router.push("/tabs/categories")}
      >
        <Text style={styles.checkoutText}>ViewAll</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    width: "90%",
    alignSelf: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "gray",
  },
  card: {
    width: (width - 50) / 2,
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  name: {
    fontWeight: "500",
    marginTop: 5,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0B4B62",
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "gray",
    fontSize: 12,
  },
  discount: {
    color: "green",
    fontSize: 10,
  },
  rating: {
    marginTop: 5,
    fontSize: 12,
  },
  btn: {
    backgroundColor: "#e63946",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  checkoutBtn: {
    backgroundColor: "#0B4B62",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: "auto",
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
    textAlign: "center",
  },
});
