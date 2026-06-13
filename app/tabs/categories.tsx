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
  ScrollView,
  Modal,
} from "react-native";
import axios from "axios";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");


const API_URL = process.env.EXPO_PUBLIC_API_URL;


// ✅ "http://192.168.1.4:5000/api" → "http://192.168.1.4:5000" base URL
const BASE_URL = API_URL?.replace("/api", "") ?? "";

// ✅ localhost image URL → mobile accessible IP
const fixImageUrl = (url: string) =>
  url?.replace("http://localhost:5000", BASE_URL) ?? "";


// ✅ Cake Card
const CakeCard = memo(({ item ,router }: any) => {
  const finalPrice =
    item.discount > 0
      ? Math.round(item.price - (item.price * item.discount) / 100)
      : item.price;

  return (
    <TouchableOpacity style={styles.card}  onPress={() =>
    router.push({
      pathname: "/cakeDetails",
      params: { id: item._id },
    })
  }>
      <Image source={{ uri: fixImageUrl(item.images?.[0]) }} style={styles.image} />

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

export default function Categories() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Step 2: Categories component inside

const router = useRouter();

  

  const filters = [
    "All",
    "Birthday",
    "Chocolate",
    "Eggless",
    "Premium",
    "Anniversary",
  ];

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [sortBy, setSortBy] = useState("popularity");
  const [isSortModalVisible, setIsSortModalVisible] = useState(false);

  const sortOptions = [
    { label: "Popularity", value: "popularity" },
    { label: "Price: Low to High", value: "priceLowToHigh" },
    { label: "Price: High to Low", value: "priceHighToLow" },
    { label: "Newest", value: "newest" },
  ];

  // ✅ API Call
  const getCakes = async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);

      setProducts(res.data.products);
      setFilteredProducts(res.data.products);
    } catch (error: any) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCakes();
  }, []);

  // ✅ Replace filter useEffect with this

  useEffect(() => {
    let updatedProducts = [...products];

    // 🔥 FILTER
    if (selectedFilter !== "All") {
      updatedProducts = updatedProducts.filter((item: any) => {
        const categories = item.category || [];
        const weight = item.weight || [];

        return (
          categories.includes(selectedFilter) || // category filter
          weight.includes(selectedFilter) || // weight filter
          item.flavor?.toLowerCase() === selectedFilter.toLowerCase() || // flavor
          item.cakeName?.toLowerCase().includes(selectedFilter.toLowerCase()) // cake name
        );
      });
    }

    // 🔥 SORT
    if (sortBy === "priceLowToHigh") {
      updatedProducts.sort((a: any, b: any) => a.price - b.price);
    }

    if (sortBy === "priceHighToLow") {
      updatedProducts.sort((a: any, b: any) => b.price - a.price);
    }

    if (sortBy === "newest") {
      updatedProducts.sort(
        (a: any, b: any) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    }

    setFilteredProducts(updatedProducts);
  }, [selectedFilter, sortBy, products]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0B4B62" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Filter Section */}
      <View style={styles.filterSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChips}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterChip,
                selectedFilter === filter && styles.activeFilter,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity 
          style={styles.sortDropdownTrigger} 
          onPress={() => setIsSortModalVisible(true)}
        >
          <Text style={styles.sortDropdownText}>
            Sort By: {sortOptions.find(opt => opt.value === sortBy)?.label}
          </Text>
          <Text style={{ fontSize: 12, color: "#666" }}>▼</Text>
        </TouchableOpacity>

        <Modal
          visible={isSortModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsSortModalVisible(false)}
        >
          <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1} 
            onPress={() => setIsSortModalVisible(false)}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Sort Products</Text>
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.optionItem,
                    sortBy === option.value && styles.selectedOption
                  ]}
                  onPress={() => {
                    setSortBy(option.value);
                    setIsSortModalVisible(false);
                  }}
                >
                  <Text style={[
                    styles.optionText,
                    sortBy === option.value && styles.selectedOptionText
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>

     

<FlatList
  data={filteredProducts}
  keyExtractor={(item: any) => item._id}
  numColumns={2}
  showsVerticalScrollIndicator={false}
  columnWrapperStyle={{
    justifyContent: "space-between",
    marginBottom: 15,
  }}
  contentContainerStyle={{
    paddingBottom: 120, // 🔥 last card cut aagadhu
  }}
  renderItem={({ item }) => (
      <CakeCard item={item} router={router} />
  )}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    alignSelf: "center",
    marginVertical: 20,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  filterSection: {
    marginBottom: 15,
  },

  filterChips: {
    flexDirection: "row",
    paddingBottom: 10,
  },

  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: "#f2f2f2",
    marginRight: 10,
  },

  activeFilter: {
    backgroundColor: "#0e4d65",
  },

  filterText: {
    color: "#333",
    fontWeight: "500",
  },

  activeFilterText: {
    color: "#fff",
  },

  sortDropdownTrigger: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fff",
    marginBottom: 15,
  },

  sortDropdownText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    elevation: 5,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
    color: "#0e4d65",
  },

  optionItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  selectedOption: {
    backgroundColor: "#f0f7f9",
  },

  optionText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
  },

  selectedOptionText: {
    color: "#0e4d65",
    fontWeight: "700",
  },

  // ✅ Card style replace pannunga

card: {
  width: (width - 50) / 2,  
  minHeight: 290,   // 🔥 same size all cards
  borderRadius: 12,
  backgroundColor: "#fff",
  marginBottom: 10,
  elevation: 3,
  overflow: "hidden",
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
    color: "#e91e47",
    fontWeight: "700",
    fontSize: 16,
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
});
