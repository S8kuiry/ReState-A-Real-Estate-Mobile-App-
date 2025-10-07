import { Card, FeaturedCard } from "@/components/Cards";
import Filter from "@/components/Filter";
import NoResult from "@/components/NoResult";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getLatestProperties, getProperties } from "@/lib/appWrite";
import { useGlobalContext } from "@/lib/global-provider";
import seed from "@/lib/seed";
import { useAppwrite } from "@/lib/userAppwrite"; // ✅ corrected import
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  const router = useRouter();
  const { user } = useGlobalContext();
  const params = useLocalSearchParams<{ query?: string; filter?: string }>();

 

  // ✅ Fetch properties with filters
  const {
    data: properties,
    loading,
    refetch,
  } = useAppwrite({
    fn: getProperties,
    params: {
      filter: params.filter || "All",
      query: params.query || "",
      
    },
    skip: false,
  });

// handle card press
const handleCardPress = (id:string) =>router.push(`./properties/${id}`)

  // ✅ Re-fetch when filters change
  useEffect(() => {
    refetch({
      filter: params.filter || "All",
      query: params.query || "",
      
    });
  }, [params.filter, params.query]);

  // ✅ Avatar generator
  const generatedAvatar =
    user?.name || user?.email
      ? `https://ui-avatars.com/api/?name=${encodeURIComponent(
          user?.name || user?.email
        )}&background=0D8ABC&color=fff&size=128`
      : "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff&size=128";

  // ✅ Header + Top Section UI
  const renderHeader = () => (
    <View className="px-2 pt-8 pb-5 bg-white flex-1">
     {/* 
      <TouchableOpacity
        onPress={seed}
        className="pb-4 w-full items-center justify-center"
        activeOpacity={0.8}
      >
        <Text className="text-blue-400 text-center font-rubik-semibold text-base">
          Seed
        </Text>
      </TouchableOpacity>*/}

      {/* ---------- Header Section ---------- */}
      <View className="flex mt-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={()=>router.push('/(root)/(tabs)')} className="flex flex-row items-center gap-3">
          <View className="rounded-full bg-primary-100/20 flex flex-col items-center justify-center w-12 h-12">
          <Image source={icons.backArrow} className="size-6 " resizeMode="contain"></Image></View>
          
        </TouchableOpacity>

        {/* text */}
        <Text className="text-xl font-rubik-medium ">Search Your Ideal Home</Text>
        {/* Bell Icon */}
        <TouchableOpacity>
          <Image source={icons.bell} className="size-6" />
        </TouchableOpacity>
      </View>

      {/* ---------- Search Area ---------- */}
      <View className="mt-3">
        <Search />
      </View>

    
      {/* ---------- Recommendation Section ---------- */}
      <View className="mt-8 flex flex-row items-center justify-between">
        <Text className="text-xl font-rubik-semibold">
          Our Recommendation
        </Text>
        <TouchableOpacity>
          <Text className="text-[#0061FF] text-base font-rubik-semibold">
            See All
          </Text>
        </TouchableOpacity>
      </View>

      {/* ---------- Filter ---------- */}
      <Filter />

      {/* -------- found ------ */}
      <View className="w-full flex flex-row items-end mt-4  justify-start">
        <Text className="text-xl font-rubik-bold" >Found {properties?properties.length:'0'} {'Properties'}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white ">
      {/* ✅ Single FlatList handles full screen scrolling */}
      <FlatList
        data={properties || []}
        renderItem={({ item }) => <Card item={item} onPress={()=>handleCardPress(item.$id)} />}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          // ✅ Centers all columns
          paddingHorizontal: 10,
          paddingBottom: 100,
          rowGap: 15, 
          
          

         
        }}
        ListEmptyComponent={
          loading?(
            <ActivityIndicator size={'large'} className="text-primary-300 mt-5 "/>
          ):<NoResult/>
        }
      />
    </SafeAreaView>
  );
}
