import React from "react";
import { View, Image, StyleSheet, Dimensions, Text } from "react-native";
import Swiper from "react-native-swiper";

const { width } = Dimensions.get("window");

export default function TestSwiper() {
  return (
    <View style={styles.container}>
      

      <Swiper
        autoplay
        autoplayTimeout={2.5}
        loop
        showsPagination
      >
        <View style={styles.slide}>
          <Image
            source={{
              uri: "https://imgcdn.floweraura.com/chocolate-cake-landingpage-fa-desktop.jpg",
            }}
            style={styles.image}
          />
        </View>

        <View style={styles.slide}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1606787366850-de6330128bfc",
            }}
            style={styles.image}
          />
        </View>
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 250,   // 🔥 MUST
  },
  slide: {
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: width,
    height: 250,
  },
});