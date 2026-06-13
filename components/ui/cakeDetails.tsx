import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import axios from "axios";
import { useAppSelector } from "../../redux/hooks";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const BASE_URL = API_URL?.replace("/api", "") ?? "";

const fixImageUrl = (url: string) =>
  url?.replace("http://localhost:5000", BASE_URL) ?? "";

export default function CakeDetailsUI() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { token } = useAppSelector((state) => state.auth);

  const [cake, setCake] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedWeight, setSelectedWeight] = useState("1 Kg");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<any[]>([]);
  const [addingToCart, setAddingToCart] = useState(false);

  const standardWeights = [
    "0.5 Kg",
    "1 Kg",
    "1.5 Kg",
    "2 Kg",
    "2.5 Kg",
    "3 Kg",
  ];

  const variants = [
    {
      name: "Birthday Caps",
      price: 70,
      image: "https://m.media-amazon.com/images/I/617ZmT9mO0S._UL1500_.jpg",
    },
    {
      name: "Snow Spray",
      price: 30,
      image:
        "https://n3.sdlcdn.com/imgs/i/k/x/Snow-Spray-for-Party-Celebration-SDL724902112-1-f17c6.jpg",
    },
    {
      name: "Fire Candle",
      price: 30,
      image:
        "https://5.imimg.com/data5/XQ/DR/FS/SELLER-27345468/sparkling-fire-candle-for-birthday-12-cm-pack-of-6-candle-multicolor-pack-of-6--500x500.jpeg",
    },
  ];

  const toggleVariant = (variant: any) => {
    const exists = selectedVariants.find((v) => v.name === variant.name);
    if (exists) {
      setSelectedVariants(
        selectedVariants.filter((v) => v.name !== variant.name),
      );
    } else {
      setSelectedVariants([...selectedVariants, variant]);
    }
  };

  useEffect(() => {
    const fetchCake = async () => {
      try {
        const res = await axios.get(`${API_URL}/products/${id}`);
        const product = res.data.product || res.data;
        setCake(product);
      } catch (error) {
        console.log("Cake Details Error:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchCake();
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      Alert.alert("Login Required", "Please login to add items to cart", [
        { text: "Cancel" },
        { text: "Login", onPress: () => router.push("/login") },
      ]);
      return;
    }

    try {
      setAddingToCart(true);
      const res = await axios.post(
        `${API_URL}/cart`,
        {
          productId: cake._id,
          weight: selectedWeight,
          quantity: 1,
          price: finalPrice,
          addons: selectedVariants,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (res.data.success) {
        Alert.alert("Success", "Item added to cart!", [
          { text: "Continue Shopping" },
          { text: "Go to Cart", onPress: () => router.push("/tabs/cart") },
        ]);
      }
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.response?.data?.message || "Failed to add to cart",
      );
    } finally {
      setAddingToCart(false);
    }
  };

  const finalPrice =
    cake?.discount > 0
      ? Math.round(cake?.price - (cake?.price * cake?.discount) / 100)
      : cake?.price;

  const variantsTotal = selectedVariants.reduce(
    (sum, item) => sum + item.price,
    0,
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0B4B62" />
      </View>
    );
  }

  if (!cake) {
    return (
      <View style={styles.loader}>
        <Text style={{ color: "gray" }}>Cake not found!</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView style={styles.container}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#0B4B62" />
        </TouchableOpacity>

        {/* Main Image */}
        <Image
          source={{ uri: fixImageUrl(cake.images?.[selectedImageIndex]) }}
          style={styles.mainImage}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.thumbScroll}
        >
          {cake.images?.map((img: string, index: number) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedImageIndex(index)}
              style={[
                styles.thumbWrap,
                selectedImageIndex === index && styles.activeThumb,
              ]}
            >
              <Image source={{ uri: fixImageUrl(img) }} style={styles.thumb} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>{cake.cakeName}</Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>
              {cake.averageRating || 0} ({cake.totalReviews || 0} Reviews)
            </Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{finalPrice}</Text>
            {cake.discount > 0 && (
              <>
                <Text style={styles.oldPrice}>₹{cake?.price}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{cake.discount}% OFF</Text>
                </View>
              </>
            )}
          </View>

          <Text style={styles.description}>{cake.description}</Text>

          {/* Variants */}
          <Text style={styles.heading}>Make it extra special</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.variantScroll}
          >
            {variants.map((item, index) => {
              const selected = selectedVariants.some(
                (v) => v.name === item.name,
              );
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.variantCard, selected && styles.activeVariant]}
                  onPress={() => toggleVariant(item)}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.variantImg}
                  />
                  <Text style={styles.variantText}>{item.name}</Text>
                  <Text style={styles.variantPrice}>+ ₹{item.price}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Weight */}
          <Text style={styles.heading}>Select Weight</Text>
          <View style={styles.weightWrap}>
            {standardWeights.map((weight) => (
              <TouchableOpacity
                key={weight}
                style={[
                  styles.weightBtn,
                  selectedWeight === weight && styles.activeWeight,
                ]}
                onPress={() => setSelectedWeight(weight)}
              >
                <Text
                  style={[
                    styles.weightText,
                    selectedWeight === weight && styles.activeWeightText,
                  ]}
                >
                  {weight}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed Bottom Buttons */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.cartBtn}
          onPress={handleAddToCart}
          disabled={addingToCart}
        >
          {addingToCart ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="cart-outline" size={20} color="#fff" />
              <Text style={styles.btnText}>ADD TO CART</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buyBtn}
          onPress={() => {
            const orderData = {
              productId: cake._id,
              cakeName: cake.cakeName,
              price: finalPrice,
              weight: selectedWeight,
              image: fixImageUrl(cake.images[selectedImageIndex]),
              variants: selectedVariants,
              quantity: 1,
            };

            router.push({
              pathname: "/cakeOrder",
              params: { product: JSON.stringify(orderData) },
            });
          }}
        >
          <Text style={styles.btnText}>
            BUY NOW (₹{finalPrice + variantsTotal})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  backBtn: {
    position: "absolute",
    top: 45,
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 8,
    borderRadius: 20,
  },
  mainImage: {
    width: width,
    height: 350,
  },
  thumbScroll: {
    paddingHorizontal: 15,
    marginTop: 10,
  },
  thumbWrap: {
    borderWidth: 2,
    borderColor: "transparent",
    borderRadius: 10,
    marginRight: 10,
    padding: 2,
  },
  activeThumb: {
    borderColor: "#0B4B62",
  },
  thumb: {
    width: 65,
    height: 65,
    borderRadius: 8,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 5,
  },
  ratingText: {
    color: "#666",
    fontSize: 14,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    gap: 10,
  },
  price: {
    fontSize: 26,
    color: "#0B4B62",
    fontWeight: "bold",
  },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#999",
    fontSize: 16,
  },
  discountBadge: {
    // backgroundColor: "#E8F5E9",
    // paddingHorizontal: 8,
    // paddingVertical: 4,
    // borderRadius: 6,
  },
  discountText: {
    color: "#2E7D32",
    fontWeight: "bold",
    fontSize: 12,
  },
  description: {
    color: "#666",
    lineHeight: 20,
    marginTop: 15,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15,
    color: "#333",
  },
  variantScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  variantCard: {
    width: 130,
    padding: 10,
    borderWidth: 1.5,
    borderColor: "#f0f0f0",
    borderRadius: 15,
    marginRight: 12,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  activeVariant: {
    borderColor: "#0B4B62",
    backgroundColor: "#F0F7F9",
  },
  variantImg: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  variantText: {
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
    fontWeight: "500",
  },
  variantPrice: {
    fontWeight: "700",
    marginTop: 4,
    color: "#0B4B62",
  },
  weightWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  weightBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: "#f0f0f0",
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  activeWeight: {
    borderColor: "#0B4B62",
    backgroundColor: "#0B4B62",
  },
  weightText: {
    color: "#555",
    fontWeight: "500",
  },
  activeWeightText: {
    color: "#fff",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    flexDirection: "row",
    padding: 15,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    gap: 12,
  },
  cartBtn: {
    flex: 1,
    backgroundColor: "#333",
    flexDirection: "row",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buyBtn: {
    flex: 1,
    backgroundColor: "#0B4B62",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});
