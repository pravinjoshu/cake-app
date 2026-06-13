import Carousel from '@/components/ui/carousel';
import TestSwiper from '@/components/ui/test';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from "react";
import SearchBar from '@/components/searchbar';
import Cakeflovor from '@/components/ui/cakeFlaour';
import CakePrice from '@/components/ui/cakePrice';
import Footer from '@/components/ui/cakeAbout';


export default function Home() {
  const [search, setSearch] = useState("");
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ flex: 0 }}>
        <View style={{ paddingHorizontal: 15 , position:'fixed' , top:0 , left:0 , right:0 , zIndex:999,}}>
          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder="Search cakes..."
          />
        </View>
        <Carousel /> 
        <Cakeflovor/>
        <CakePrice/>
        <Footer/> 
      </ScrollView>
    </SafeAreaView>
  );
}