
import { View, Text, Image } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import icons from '@/constants/icons'

const TabsLayout = () => {
    return (
        <Tabs screenOptions={{
            headerShown: false,

            tabBarShowLabel: false,
            tabBarStyle: {
                backgroundColor: 'white',
                position:'absolute',
                borderTopWidth:1,
                borderTopColor:'#0061FF1A',
                minHeight:70,
                paddingTop:2
            }

        }}>
            <Tabs.Screen name='index' options={{ title: 'Home',tabBarIcon:({focused})=>(
                <View className='flex-1 flex flex-col items-center justify-center mt-4'>
                    <Image source={icons.home} className='size-6' tintColor={focused?'#0061ff':"#666876"} resizeMode='contain'></Image>
                    <Text className={`${focused?'text-primary-300 font-rubik-medium':'text-black-200 fonr-rubik'} text-xs text-center w-full mt-1`}>Home</Text>
                    
                </View>
            ) }}></Tabs.Screen>
            <Tabs.Screen name='Explore' options={{ title: 'Explore',tabBarIcon:({focused})=>(
                <View  className='flex-1 flex flex-col items-center justify-center mt-4'>
                    <Image source={icons.search} className='size-6' tintColor={focused?'#0061ff':"#666876"} resizeMode='contain'></Image>
                                        <Text className={`${focused?'text-primary-300 font-rubik-medium':'text-black-200 fonr-rubik'} text-xs text-center w-full mt-1`}>Search</Text>

                </View>
            ) }}></Tabs.Screen>
            <Tabs.Screen name='Profile' options={{ title: 'Profile',tabBarIcon:({focused})=>(
                <View  className='flex-1 flex flex-col items-center justify-center mt-4'>
                    <Image source={icons.person} className='size-6' tintColor={focused?'#0061ff':"#666876"} resizeMode='contain'></Image>
                                        <Text className={`${focused?'text-primary-300 font-rubik-medium':'text-black-200 fonr-rubik'} text-xs text-center w-full mt-1`}>Profile</Text>

                </View>
            ) }}></Tabs.Screen>



        </Tabs>
    )
}

export default TabsLayout