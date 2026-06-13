 
import React from "react";
import { View, Image, StyleSheet, Dimensions, Text } from "react-native";
import Swiper from "react-native-swiper";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const { width } = Dimensions.get("window");

export default function Carousel() {
  // const api_url = "YOUR_API_URL";

  // /* ================= FETCH BANNERS ================= */
  // const fetchBanners = async () => {
  //   const res = await axios.get(`${api_url}/banner`);
  //   return res.data.data;
  // };

  // const {
  //   data: banners = [],
  //   isLoading,
  //   isError,
  // } = useQuery({
  //   queryKey: ["banners"],
  //   queryFn: fetchBanners,
  // });

  // if (isLoading) {
  //   return <ActivityIndicator size="large" color="red" />;
  // }

  // if (isError) {
  //   return <Text>Error loading banners</Text>;
  // }

  return (
    <View style={styles.container}>
       
      <Swiper
        autoplay
        autoplayTimeout={5}
        loop
        showsPagination
      >
        {/* Static Banner */}
        <View style={styles.slide}>
          <Image 
            source={{
              uri: "https://imgcdn.floweraura.com/chocolate-cake-landingpage-fa-desktop.jpg?tr=w-1280,dpr-1.5,q-70",
            }}
            style={styles.image}
          />
        </View>
        <View style={styles.slide}>
          <Image
             
            source={{
              uri: "https://media.licdn.com/dms/image/v2/D4D12AQH9zP6UixRJQw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1674648769474?e=2147483647&v=beta&t=z6sJu-2SM_Xlupwfi-QvrPrL58S2Nlgas-ob6aPHsfU",
            }}
            style={styles.image}
          />
        </View>
 

        {/* Dynamic Banners */}
        {/* {banners.map((banner) => (
          <View key={banner._id} style={styles.slide}>
            <Image
              source={{ uri: banner.image }}
              style={styles.image}
            />
          </View>
        ))} */}
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    height: 250,
    alignSelf: "center",
   
  },
  slide: {
    flex:1,
    overflow: "hidden",
      borderRadius: 10,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode:"stretch",
     
  },
});