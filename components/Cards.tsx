import icons from "@/constants/icons";
import images from "@/constants/images";
import { Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Filter from "@/components/Filter"
import { Models } from "react-native-appwrite";

interface props {
    onPress?: () => void,
    item:Models.Document


}

export const FeaturedCard = ({ onPress,item }: props) => {
    return (
        <TouchableOpacity onPress={onPress} className="flex flex-col items-start w-60 h-80 relative rounded-xl overflow-hidden ">
            <ImageBackground imageStyle={{ borderRadius: 10 }} source={{uri:item.image}} className="size-full " >

                {/* Linear Gradient Overlay */}
                <LinearGradient
                    colors={["rgba(0,0,0,0.4)", "rgba(0,0,0,0.2)", "transparent"]}
                    start={{ x: 0, y: 1 }}
                    end={{ x: 0, y: 0 }}
                    className="flex-1 rounded-xl justify-end p-4"
                >
                    {/*-- rating -- */}
                    <View className="absolute top-5 right-5 flex flex-row items-center justify-center bg-white/90 rounded-[50px] px-1 w-[3.5rem] h-6 z-10 gap-1">
                        <Image source={icons.star} className="w-3 h-3"></Image>
                        <Text className="text-sm text-[#246BFD]  font-rubik-semibold">{item.rating}</Text>
                    </View>
                    {/*--------- text info --------- */}
                    <View className="w-full flex flex-col gap-2 h-auto absolute bottom-0 left-0 right-0 z-10 px-4 pb-3">
                        <Text numberOfLines={1} className="text-white font-rubik-bold text-xl" >{item.name}</Text>
                        <Text numberOfLines={1} className="text-white font-rubik-regular text-sm">{item.address}</Text>
                        <Text className="text-white font-rubik-bold text-xl">${item.price}</Text>

                    </View>

                </LinearGradient>



            </ImageBackground>






        </TouchableOpacity>
    )


}

export const Card = ({onPress,item}:props) => {
  return (
    <TouchableOpacity onPress={onPress}
      className=" overflow-hidden w-[180px] h-[270px] bg-white rounded-xl shadow-xl shadow-black p-2 mr-2"
    >
      {/* ----- Image Section ----- */}
      <View className="w-full h-[65%] relative rounded-xl overflow-hidden">
        <ImageBackground
          source={{uri:item.image}}
          className="w-full h-full"
          imageStyle={{ borderRadius: 10 }}
        >
          {/* Gradient Overlay */}
          <LinearGradient
            colors={["rgba(0,0,0,0.2)", "rgba(0,0,0,0)"]}
            className="absolute bottom-0 w-full h-[60%]"
          />
        </ImageBackground>

        {/* Rating Badge */}
        <View className="absolute top-3 right-3 flex flex-row items-center justify-center bg-white/90 rounded-full px-2 py-1 shadow">
          <Image source={icons.star} className="w-3 h-3" />
          <Text className="ml-1 text-xs text-[#246BFD] font-rubik-semibold">{item.rating}</Text>
        </View>
      </View>

      {/* ----- Info Section ----- */}
      <View className="flex-1 px-2 pt-2">
        <Text  className="text-base text-gray-900 font-rubik-bold" numberOfLines={1}>
          {item.name}
        </Text>
        <Text numberOfLines={1} className="text-xs text-gray-500 font-rubik-regular mb-2">
          {item.address}
        </Text>

        {/* Price & Heart */}
        <View className="w-full flex flex-row items-center justify-between pt-2">
          <Text className="text-[#0061FF] font-rubik-bold text-sm">${item.price}</Text>
          <TouchableOpacity className="p-1 rounded-full bg-gray-100 shadow-sm">
            <Image
              source={icons.heart}
              className="w-4 h-4"
              tintColor={"#090909ff"}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};