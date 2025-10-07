import { View, TextInput, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { useRouter, usePathname, useLocalSearchParams } from "expo-router";
import { useDebouncedCallback } from "use-debounce";
import icons from "@/constants/icons";

const Search = () => {
  const router = useRouter();
  const path = usePathname();
  const local = useLocalSearchParams();

  const [search, setSearch] = useState(local.query?.toString() || "");

  // ✅ Proper debounce usage (500ms delay)
  const debouncedSearch = useDebouncedCallback((text: string) => {
    router.setParams({ query: text });
  }, 500);

  const handleSearch = (text: string) => {
    setSearch(text);
    debouncedSearch(text);
  };

  return (
    <View className="w-full my-4 rounded-sm bg-[#FBFBFD] h-14 flex-row items-center px-4 border border-primary-100/60">
      {/* Search Icon */}
      <Image source={icons.search} className="w-5 h-5 mr-3" resizeMode="contain" />

      {/* Search Input */}
      <TextInput
        className="flex-1 h-full font-rubik text-base text-gray-800"
        placeholder="Search something in titlecase..."
        placeholderTextColor="#9CA3AF"
        value={search}
        onChangeText={handleSearch}
      />

      {/* Filter Button */}
      <TouchableOpacity activeOpacity={0.7} className="ml-3">
        <Image source={icons.filter} className="w-5 h-5" resizeMode="contain" />
      </TouchableOpacity>
    </View>
  );
};

export default Search;
