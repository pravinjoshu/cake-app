import React, { useState } from "react";
import { ImagePickerAsset } from "expo-image-picker";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import { Feather } from "@expo/vector-icons";
import axios from "axios";
import { useSelector } from "react-redux";
import { useQuery, useMutation } from "@tanstack/react-query";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const ReviewsPage = () => {
  const token = useSelector((state: any) => state.auth.token);

  const [formData, setFormData] = useState<{
    cakeId: string;
    cakeName: string;
    description: string;
    rating: number;
    images: ImagePickerAsset[];
  }>({
    cakeId: "",
    cakeName: "",
    description: "",
    rating: 5,
    images: [],
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Fetch Products
  const getProducts = async () => {
    const res = await axios.get(`${API_URL}/products`);
    return res.data?.products || [];
  };

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  // Pick Images
  const pickImages = async () => {
    if (formData.images.length >= 3) {
      Alert.alert("Maximum 3 images only");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsMultipleSelection: true,
      selectionLimit: 3,
    });

    if (!result.canceled) {
      const selected = result.assets.slice(
        0,
        3 - formData.images.length
      );

      setFormData({
        ...formData,
        images: [...formData.images, ...selected],
      });
    }
  };

  // Remove Image
  const removeImage = (index: number) => {
    const updated = formData.images.filter((_, i) => i !== index);

    setFormData({
      ...formData,
      images: updated,
    });
  };

  // Submit Review
  const postReview = async () => {
    const data = new FormData();

    data.append("product", formData.cakeId);
    data.append("productId", formData.cakeId);
    data.append("cakeName", formData.cakeName);
    data.append("description", formData.description);
    data.append("rating", String(formData.rating));

    formData.images.forEach((img: any) => {
      data.append("images", {
        uri: img.uri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);
    });

    const response = await axios.post(
      `${API_URL}/review`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  };

  const { mutate, isPending } = useMutation({
    mutationFn: postReview,
    onSuccess: () => {
      setSuccess(true);
      setFormData({
        cakeId: "",
        cakeName: "",
        description: "",
        rating: 5,
        images: [] as ImagePickerAsset[],
      });
    },
    onError: () => {
      setError("Failed to post review");
    },
  });

  const handleSubmit = () => {
    if (!token) return setError("Please login first");
    if (!formData.cakeId) return setError("Select cake");
    if (!formData.description) return setError("Write review");
    if (formData.images.length === 0)
      return setError("Upload image");

    setError("");
    mutate();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Share Your Experience</Text>

      {success && (
        <Text style={styles.success}>
          Review Posted Successfully 🎉
        </Text>
      )}

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      {/* Cake Picker */}
      <Text style={styles.label}>Select Cake</Text>

      <View style={styles.pickerBox}>
        <Picker
          selectedValue={formData.cakeId}
          onValueChange={(value) => {
            const selected = products.find(
              (item: any) => item._id === value
            );

            if (selected) {
              setFormData({
                ...formData,
                cakeId: selected._id,
                cakeName: selected.cakeName,
              });
            }
          }}
        >
          <Picker.Item label="Choose Cake" value="" />
          {products.map((cake: any) => (
            <Picker.Item
              key={cake._id}
              label={cake.cakeName}
              value={cake._id}
            />
          ))}
        </Picker>
      </View>

      {/* Rating */}
      <Text style={styles.label}>Rate Cake</Text>

      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() =>
              setFormData({ ...formData, rating: star })
            }
          >
            <Feather
              name="star"
              size={30}
              color={
                star <= formData.rating
                  ? "#FFD700"
                  : "#ccc"
              }
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Review */}
      <Text style={styles.label}>Your Review</Text>

      <TextInput
        multiline
        numberOfLines={5}
        style={styles.input}
        placeholder="Write your review..."
        value={formData.description}
        onChangeText={(text) =>
          setFormData({
            ...formData,
            description: text,
          })
        }
      />

      {/* Upload */}
      <TouchableOpacity
        style={styles.uploadBtn}
        onPress={pickImages}
      >
        <Feather name="upload" size={20} color="#fff" />
        <Text style={styles.btnText}>Upload Photos</Text>
      </TouchableOpacity>

      {/* Preview */}
      <ScrollView horizontal>
        {formData.images.map((img: any, index) => (
          <View key={index} style={styles.previewBox}>
            <Image
              source={{ uri: img.uri }}
              style={styles.preview}
            />
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => removeImage(index)}
            >
              <Feather
                name="x"
                size={16}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Submit */}
      <TouchableOpacity
        style={styles.submitBtn}
        onPress={handleSubmit}
        disabled={isPending}
      >
        {isPending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>
            Post Review
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ReviewsPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 8,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  uploadBtn: {
    backgroundColor: "#ff4d6d",
    padding: 14,
    borderRadius: 10,
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  submitBtn: {
    backgroundColor: "#1f5d7a",
    padding: 16,
    borderRadius: 10,
    marginTop: 25,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  previewBox: {
    marginRight: 10,
    marginTop: 15,
    position: "relative",
  },
  preview: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },
  removeBtn: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "red",
    borderRadius: 10,
    padding: 3,
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
  success: {
    color: "green",
    marginBottom: 10,
  },
});