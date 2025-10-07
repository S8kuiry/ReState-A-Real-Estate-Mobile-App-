import { Card, FeaturedCard } from "@/components/Cards";
import Filter from "@/components/Filter";
import NoResult from "@/components/NoResult";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import { getLatestProperties, getProperties } from "@/lib/appWrite";
import { useGlobalContext } from "@/lib/global-provider";
import seed from "@/lib/seed";
import { useAppwrite } from "@/lib/userAppwrite";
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

export default function Index() {
  const router = useRouter();
  const { user } = useGlobalContext();
  const params = useLocalSearchParams<{ query?: string; filter?: string }>();

  // ✅ Fetch latest properties
  const {
    data: latestProperties,
    loading: latestPropertiesLoading,
  } = useAppwrite({
    fn: getLatestProperties,
    params: {},
  });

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

  // ✅ Re-fetch when filters change
  useEffect(() => {
    refetch({
      filter: params.filter || "All",
      query: params.query || "",
      limit: 8,
    });
  }, [params.filter, params.query]);

  // ✅ Avatar generator
  const generatedAvatar =
    user?.name || user?.email
      ? `https://ui-avatars.com/api/?name=${encodeURIComponent(
          user?.name || user?.email
        )}&background=0D8ABC&color=fff&size=128`
      : "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff&size=128";

  // ✅ Header Section
  const renderHeader = () => (
    <View className="px-2 pt-8 pb-5 bg-white flex-1">
      <View className="flex mt-4 flex-row items-center justify-between">
        <TouchableOpacity className="flex flex-row items-center gap-3">
          <Image
            source={{ uri: generatedAvatar }}
            className="w-12 h-12 rounded-full"
          />
          <View>
            <Text className="text-sm font-rubik-bold">
              {user?.name || "User Name"}
            </Text>
            <Text className="text-sm text-gray-500">
              {user?.email || "user@gmail.com"}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={icons.bell} className="size-6" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View className="mt-3">
        <Search />
      </View>

      {/* Featured Section */}
      <View className="mt-5 flex flex-row items-center justify-between">
        <Text className="text-xl font-rubik-semibold">Featured</Text>
        <TouchableOpacity>
          <Text className="text-[#0061FF] text-base font-rubik-semibold">
            See All
          </Text>
        </TouchableOpacity>
      </View>

      {/* Featured Cards */}
      {latestPropertiesLoading ? (
        <ActivityIndicator size={"large"} className="text-primary-300 " />
      ) : !latestProperties || latestProperties.length === 0 ? (
        <NoResult />
      ) : (
        <FlatList
          data={latestProperties}
          renderItem={({ item }) => (
            <FeaturedCard
              item={item}
              onPress={() => router.push(`/properties/${item.$id}`)}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingVertical: 15,
            gap: 15,
          }}
        />
      )}

      {/* Recommendation Section */}
      <View className="mt-8 flex flex-row items-center justify-between">
        <Text className="text-xl font-rubik-semibold">Our Recommendation</Text>
        <TouchableOpacity>
          <Text className="text-[#0061FF] text-base font-rubik-semibold">
            See All
          </Text>
        </TouchableOpacity>
      </View>

      <Filter />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white ">
      <FlatList
        data={properties || []}
        renderItem={({ item }) => (
          <Card item={item} onPress={() => router.push(`/properties/${item.$id}`)} />
        )}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: 100,
          rowGap: 15,
        }}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size={"large"}
              className="text-primary-300 mt-5 "
            />
          ) : (
            <NoResult />
          )
        }
      />
    </SafeAreaView>
  );
}
