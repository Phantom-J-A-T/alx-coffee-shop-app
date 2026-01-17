import { useRouter } from 'expo-router';
import { ChevronLeft, Phone, Target } from 'lucide-react-native';
import React from 'react';
import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';

export default function DeliveryScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      {/* Full Screen Map Background */}
      <Image 
        source={require('../assets/images/Map.png')} 
        className="absolute inset-0 w-full h-full"
        resizeMode="cover"
      />

      {/* Top Navigation Overlay */}
      <SafeAreaView className="px-8 mt-4">
        <View className="flex-row justify-between">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-12 h-12 bg-white rounded-xl items-center justify-center shadow-md"
          >
            <ChevronLeft color="#2F2D2C" size={24} />
          </TouchableOpacity>
          <TouchableOpacity 
            className="w-12 h-12 bg-white rounded-xl items-center justify-center shadow-md"
          >
            <Target color="#2F2D2C" size={24} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Animated Bottom Tracking Sheet */}
      <Animated.View 
        entering={SlideInDown.springify().damping(15)}
        className="absolute bottom-0 w-full bg-white rounded-t-[40px] px-8 pt-4 pb-12 shadow-2xl"
      >
        {/* Handle bar */}
        <View className="w-12 h-1 bg-gray-200 rounded-full self-center mb-6" />

        <View className="items-center">
          <Text className="text-coffee-dark text-xl font-bold">10 minutes left</Text>
          <View className="flex-row mt-1">
            <Text className="text-gray-400">Delivery to </Text>
            <Text className="text-coffee-dark font-bold">Jl. Kpg Sutoyo</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View className="flex-row gap-x-2 mt-6">
          <View className="flex-1 h-1 bg-green-500 rounded-full" />
          <View className="flex-1 h-1 bg-green-500 rounded-full" />
          <View className="flex-1 h-1 bg-green-500 rounded-full" />
          <View className="flex-1 h-1 bg-gray-200 rounded-full" />
        </View>

        {/* Status Card */}
        <View className="flex-row items-center border border-gray-100 rounded-2xl p-4 mt-6">
          <View className="w-14 h-14 bg-gray-100 rounded-xl items-center justify-center">
             <Image 
               source={require('../assets/images/icon.png')} 
               className="w-8 h-8 opacity-60" 
               resizeMode="contain"
             />
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-coffee-dark font-bold text-base">Delivered your order</Text>
            <Text className="text-gray-400 text-xs mt-1 leading-4">
              We will deliver your goods to you in the shortest possible time.
            </Text>
          </View>
        </View>

        {/* Courier Info */}
        <View className="flex-row items-center justify-between mt-6">
          <View className="flex-row items-center">
            <Image 
              source={{ uri: 'https://i.pravatar.cc/150?u=brooklyn' }} 
              className="w-14 h-14 rounded-2xl"
            />
            <View className="ml-4">
              <Text className="text-coffee-dark font-bold text-base">Brooklyn Simmons</Text>
              <Text className="text-gray-400 text-xs">Personal Courier</Text>
            </View>
          </View>
          
          <TouchableOpacity className="w-14 h-14 border border-gray-200 rounded-2xl items-center justify-center">
            <Phone size={24} color="#2F2D2C" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}