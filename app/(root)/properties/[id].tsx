import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
  ActivityIndicator,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import icons from "@/constants/icons";
import images from "@/constants/images";
import Comment from "@/components/Comment";
import { facilities } from "@/constants/data";
import { useAppwrite } from "@/lib/userAppwrite";
import { getPropertyById } from "@/lib/appWrite";

const Property = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const windowHeight = Dimensions.get("window").height;

  const { data: property, loading, error } = useAppwrite({
    fn: getPropertyById,
    params: { id: id! },
    skip: !id,
  });

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#0061FF" />
        <Text className="text-gray-500 mt-3 font-rubik-medium">
          Loading property...
        </Text>
      </SafeAreaView>
    );
  }

  if (error || !property) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white p-4">
        <Text className="text-red-500 font-rubik-semibold text-base">
          Failed to load property
        </Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-3">
          <Text className="text-blue-500 font-rubik-medium">← Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const reviews = property.reviews || [];
  const gallery = property.gallery || [];
  const propertyFacilities = property.facilities || [];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-32 bg-white"
      >
        {/* ---------- Hero Section ---------- */}
        <View className="relative w-full  overflow-hidden shadow-md" style={{ height: windowHeight / 1.56}}>
          <Image
            source={{ uri: property.image }}
            className="size-full"
            resizeMode="cover"
          />
          <LinearGradient
            colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.7)"]}
            className="absolute inset-0"
          />

          {/* Header Buttons */}
          <View
            className="absolute inset-x-5 top-7 flex-row justify-between items-center z-10"
          >
            <TouchableOpacity
              onPress={() => router.back()}
              className="bg-white/70 backdrop-blur-md p-3 rounded-full shadow"
            >
              <Image source={icons.backArrow} className="w-5 h-5" tintColor="#0061FF" />
            </TouchableOpacity>

            <View className="flex-row items-center justify-between space-x-10">
              <TouchableOpacity className="bg-white/70 p-3 rounded-full shadow mx-3">
                <Image source={icons.heart} className="w-5 h-5" tintColor="#191D31" />
              </TouchableOpacity>
              <TouchableOpacity className="bg-white/70 p-3 rounded-full shadow">
                <Image source={icons.send} className="w-5 h-5" tintColor="#191D31" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Title Overlay */}
          <View className="absolute bottom-6 left-5 right-5 z-10">
            <Text className="text-3xl text-white font-rubik-bold mb-2">
              {property.name}
            </Text>
            <View className="flex-row items-center space-x-3">
              <View className="bg-white/20 px-3 py-1 rounded-full mr-2">
                <Text className="text-xs text-white font-rubik-bold ">
                  {property.type}
                </Text>
              </View>
              <View className="flex-row items-center space-x-1">
                <Image source={icons.star} className="w-5 h-5" />
                <Text className="text-white text-sm font-rubik-medium">
                  {property.rating || "N/A"} • {reviews.length} reviews
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* ---------- Property Details ---------- */}
        
        <View className="px-6 my-4 mt-8 space-y-6">
           <Text className="text-xl font-rubik-bold text-black-300 mt-1 mb-3 ">
              Property Details
            </Text>
          {/* Key Features */}
          <View className="flex-row justify-start gap-10 items-center my-3">
            <View className="items-center">
              <View className="bg-blue-50 p-3 rounded-full mb-2">
                <Image source={icons.bed} className="w-5 h-5" tintColor="#0061FF" />
              </View>
              <Text className="font-rubik-semibold text-black-300">{property.bedrooms}</Text>
              <Text className="text-xs text-gray-500 font-rubik">Beds</Text>
            </View>

            <View className="items-center">
              <View className="bg-blue-50 p-3 rounded-full mb-2">
                <Image source={icons.bath} className="w-5 h-5" tintColor="#0061FF" />
              </View>
              <Text className="font-rubik-semibold text-black-300">{property.bathrooms}</Text>
              <Text className="text-xs text-gray-500 font-rubik">Baths</Text>
            </View>

            <View className="items-center">
              <View className="bg-blue-50 p-3 rounded-full mb-2">
                <Image source={icons.area} className="w-5 h-5" tintColor="#0061FF" />
              </View>
              <Text className="font-rubik-semibold text-black-300">{property.area}</Text>
              <Text className="text-xs text-gray-500 font-rubik">sqft</Text>
            </View>
          </View>

          {/* Overview */}
          <View className="my-5">
            <Text className="text-xl font-rubik-bold text-black-300 mb-2">
              Overview
            </Text>
            <Text className="text-gray-600 leading-6 font-rubik">
              {property.description || "No description available."}
            </Text>
          </View>

          {/* Facilities */}
          {propertyFacilities.length > 0 && (
            <View className="my-2 w-full">
              <Text className="text-xl font-rubik-bold text-black-300 mb-3">
                Facilities
              </Text>
              <View className="flex-row flex-wrap gap-5 w-full ">
                {propertyFacilities.map((item: string, index: number) => {
                  const facility = facilities.find((f) => f.title === item);
                  return (
                    <View
                      key={index}
                      className="flex flex-col items-center w-[20%]"
                    >
                      <View className="bg-primary-300/90 rounded-full p-4 shadow">
                        <Image
                          source={facility ? facility.icon : icons.info}
                          className="w-6 h-6"
                          tintColor="white"
                        />
                      </View>
                      <Text
                        numberOfLines={1}
                        className="text-gray-700 text-sm text-center font-rubik mt-2"
                      >
                        {item}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          )}

          {/* Gallery */}
          {gallery.length > 0 && (
            <View>
              <Text className="text-xl font-rubik-bold text-black-300 mb-3">
                Gallery
              </Text>
              <FlatList
                data={gallery}
                keyExtractor={(item) => item.$id}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                  <Image
                    source={{ uri: item.image }}
                    className="w-48 h-40 rounded-2xl mr-4"
                  />
                )}
              />
            </View>
          )}

          {/* Location */}
          <View className="w-full my-3">
            <Text className="text-xl font-rubik-bold text-black-300 mb-3">
              Location
            </Text>
            <View className="flex-row items-center space-x-2">
              <Image source={icons.location} className="w-5 h-5 mr-1" tintColor="#0061FF" />
              <Text className="text-gray-600 font-rubik-medium">
                {property.address || "Unknown location"}
              </Text>
            </View>
            <Image
              source={images.map}
              className="h-56 w-full rounded-none  mt-4"
              resizeMode="contain"
            />
          </View>

          {/* Reviews */}
          {reviews.length > 0 && (
            <View>
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-xl font-rubik-bold text-black-300">
                  Reviews
                </Text>
                <TouchableOpacity>
                  <Text className="text-primary-300 font-rubik-bold text-base">
                    View All
                  </Text>
                </TouchableOpacity>
              </View>
              <Comment item={reviews[0]} />
            </View>
          )}
        </View>
      </ScrollView>

      {/* ---------- Bottom Bar ---------- */}
      <View className="absolute bottom-0 w-full bg-white border-t border-l border-r border-gray-400/40 p-6 pb-10 shadow shadow-lg shadow-black rounded-t-[35px]">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-gray-500 text-sm font-rubik-medium">Price</Text>
            <Text className="text-2xl text-primary-300 font-rubik-bold mt-1">
              ${property.price}
            </Text>
          </View>
          <TouchableOpacity className="w-[200px] shadow shadow-lg shadow-black ml-5 bg-primary-200 py-3.5 rounded-full shadow-md items-center justify-center">
            <Text className="text-white text-lg font-rubik-bold">
              Book Now
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Property;
