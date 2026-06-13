
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, Dimensions } from "react-native";
import Swiper from "react-native-swiper";
import axios from "axios";

const { width } = Dimensions.get("window");

export default function ReviewsSection() {
  const API_URL = "YOUR_API_URL"; // change this
  const [reviewData, setReviewData] = useState([]);

  useEffect(() => {
    getReview();
  }, []);

  const getReview = async () => {
    try {
      const response = await axios.get(`${API_URL}/review`);
      setReviewData(response.data.reviews);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>
        Review & Ratings for Cakes Delivery
      </Text>

      {/* Swiper */}
      <Swiper
        autoplay
        autoplayTimeout={3}
        showsPagination
        height={300}
      >
        {reviewData.map((review) => (
          <View key={review._id} style={styles.card}>
            
            {review.images?.length > 0 && (
              <>
                <Image
                  source={{ uri: review.images[0] }}
                  style={styles.image}
                />
                <Text style={styles.description}>
                  d
                </Text>
              </>
            )}

            <View style={styles.row}>
              <Text style={styles.name}>
                cake
              </Text>
              <Text style={styles.rating}>
                ⭐  5.3
              </Text>
            </View>

            <Text style={styles.date}>
              Posted On: 12-09-2023
            </Text>

          </View>
        ))}
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    width: width * 0.8,
    alignSelf: "center",
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },
  description: {
    marginTop: 5,
    fontSize: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  name: {
    fontWeight: "bold",
  },
  rating: {
    color: "orange",
  },
  date: {
    marginTop: 5,
    fontSize: 12,
    color: "gray",
  },
});