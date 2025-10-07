import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import icons from '@/constants/icons';
import images from '@/constants/images';
import { useGlobalContext } from '@/lib/global-provider';
import { logout,avatar as appwriteAvatar } from "@/lib/appWrite";

import { useRouter } from 'expo-router';

interface Props {
  icon: any;
  text: string;
  onPress?: () => void;
  textStyle?: string;
  showArrow?: boolean;
}

const Profile = () => {
 
  const router = useRouter()
  const {user,refetch} = useGlobalContext()
   const generatedAvatar = user?.name || user?.email
  ? `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || user?.email
    )}&background=0D8ABC&color=fff&size=128`
  : null;
  //logout function
  const handleLogout = async ()=>{
      try {
      const result = await logout();
      if (result) {
        Alert.alert("Logged Out Successfully");
      await refetch(); // 🔹 refresh context state
      router.push("/SignIn");// 👈 redirect to sign-in
      }
    } catch (error) {
      Alert.alert("Error logging out");
      console.log(error);
    }
  }
  const settingsItem = ({ icon, text, onPress, textStyle, showArrow }: Props) => (
    <TouchableOpacity
      onPress={onPress}
      className="w-full py-3"
      activeOpacity={0.7}
    >
      <View className="flex flex-row items-center justify-between">
        {/* Left Side */}
        <View className="flex w-full flex-row items-center gap-3">
          <Image source={icon} className="w-6 h-6" resizeMode="contain" />
          <Text className={`text-lg font-rubik-semibold text-gray-800 ${textStyle || ''}`}>
            {text}
          </Text>
        </View>

        {/* Right Arrow */}
        {showArrow && (
          <Image
            source={icons.rightArrow}
            className="w-4 h-4"
            resizeMode="contain"
          />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="h-full w-full bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-20 px-7 pt-7"
      >
        {/*--------- Header ------------ */}
        <View className="w-full flex flex-row items-center justify-between">
          <Text className="text-xl font-rubik-bold text-[#191D31]">Profile</Text>
          <TouchableOpacity>
            <Image source={icons.bell} className="w-6 h-6" resizeMode="contain" />
          </TouchableOpacity>
        </View>

        {/*-------- Profile Picture Section --------- */}
        <View className="w-full flex flex-col items-center justify-center mt-10 gap-2 border-b border-gray-300 pb-5">
          <View className="relative rounded-full size-36 shadow-md">
            <Image
              source={{uri:generatedAvatar
              }}
              className="w-full h-full rounded-full"
              resizeMode="cover"
            />
            <TouchableOpacity className="absolute p-2 rounded-full bg-blue-500 bottom-2 right-2 shadow-md">
              <Image
                source={icons.edit}
                className="w-4 h-4"
                tintColor="white"
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <Text className="text-2xl font-rubik-bold text-gray-900">
            {user?.name}
          </Text>
          <Text className="text-sm text-gray-500">{user?.email}</Text>
        </View>

        {/*------------ Booking and Payments ---------------- */}
        <View className="w-full mt-4 border-b border-gray-200 pb-2">
          {settingsItem({
            icon: icons.calendar,
            text: 'My Booking',
            showArrow: true,
          })}
          {settingsItem({
            icon: icons.wallet,
            text: 'Payments',
            showArrow: true,
          })}
        </View>

        {/*------------ Other Settings ---------------- */}
        <View className="w-full mt-4 ">
          {settingsItem({
            icon: icons.person,
            text: 'Profile',
            showArrow: true,
          })}
          {settingsItem({
            icon: icons.info,
            text: 'Notification',
            showArrow: true,
          })}
          {settingsItem({
            icon: icons.bell,
            text: 'Notification',
            showArrow: true,
          })}
          {settingsItem({
            icon: icons.shield,
            text: 'Security',
            showArrow: true,
          })}
          {settingsItem({
            icon: icons.language,
            text: 'Language',
            showArrow: true,
          })}
          {settingsItem({
            icon: icons.info,
            text: 'Help Center',
            showArrow: true,
          })}{settingsItem({
            icon: icons.people,
            text: 'Invite Friends',
            showArrow: true,
          })}
          <View className='h-4'></View>
          {settingsItem({
            icon: icons.logout,
            text: 'Logout',
            textStyle:'text-red-500',
            showArrow: true,
            onPress:handleLogout
          })}
        </View>
        

        
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
