 
 import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function Cakeflovor() {

//   const router = useRouter();

  const cakeCategories = [
    { id: 4, name: "Classic", image: "https://bkmedia.bakingo.com/choco-vanilla-cake0006chva-AAA.jpg" },
    { id: 2, name: "Birthday", image: "https://bkmedia.bakingo.com/black-forest-cake0001chbl-AAAA1.jpg" },
    { id: 3, name: "Designer", image: "https://bkmedia.bakingo.com/pokemon-pikachu-theme-cake-them4989flav-A.jpg" },
    { id: 1, name: "Anniversary", image: "https://imgcdn.floweraura.com/rosy-kiss-red-velvet-cake.jpg" },
    { id: 5, name: "Photo", image: "https://bkmedia.bakingo.com/older-wiser-hotter-bento-cake.jpg" },
    { id: 6, name: "Kids", image: "https://bkmedia.bakingo.com/little-panda-party-cake.jpg" },
    
  ];

  const gotoCakeAll = (categoryName: string) => {
    // router.push({
    //   pathname: "/gallery",
    //   params: { selectedFilter: categoryName },
    // });
    console.log("Navigate to Gallery with filter:", categoryName);
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => gotoCakeAll(item.name)}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.name} Cakes</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.mainTitle}>Cakes by Flavour</Text>
      <Text style={styles.subtitle}>Order Your Favourite Cake Online</Text>

      {/* ✅ map() grid - FlatList inside ScrollView fix */}
      <View style={styles.grid}>
        {cakeCategories.map((item) => (
          <TouchableOpacity
            key={item.id.toString()}
            style={styles.card}
            onPress={() => gotoCakeAll(item.name)}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.name} Cakes</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
 
 const styles = StyleSheet.create({
  container: {
    marginTop:20,
    width:"90%",
    alignSelf:"center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 10,
    color: "gray",
  },
  card: {
    width: (width - 60) / 2, // 🔥 2 cards per row with some margin
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    position: "relative",
  },
  image: {
    width: "100%",
    height: 150,
  },
  title: {
    padding: 8,
    fontWeight: "600",
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.13)",
    color: "#fff",
    textAlign: "center",
  },
});