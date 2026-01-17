import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Heart, Star } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const sizes = ['S', 'M', 'L'];

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState('M');
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <SafeAreaView className="px-8 pt-4">
          {/* Header */}
          <View className="flex-row justify-between items-center mb-6">
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeft color="#2F2D2C" size={28} />
            </TouchableOpacity>
            <Text className="text-coffee-dark text-lg font-bold text-center">Detail</Text>
            <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
              <Heart 
                color={isFavorite ? "#ED5151" : "#2F2D2C"} 
                fill={isFavorite ? "#ED5151" : "transparent"} 
                size={24} 
              />
            </TouchableOpacity>
          </View>

          {/* Main Product Image */}
          <Image 
            source={require('../../assets/images/MochaDescription.png')} 
            className="w-full h-64 rounded-[40px]"
            resizeMode="cover"
          />

          {/* Title & Info */}
          <View className="mt-6">
            <Text className="text-coffee-dark text-2xl font-bold">Caffe Mocha</Text>
            <Text className="text-gray-400 text-sm mt-1">Ice/Hot</Text>
            
            <View className="flex-row justify-between items-center mt-4">
              <View className="flex-row items-center">
                <Star size={20} color="#FBBE21" fill="#FBBE21" />
                <Text className="text-coffee-dark font-bold text-base ml-1">4.8</Text>
                <Text className="text-gray-400 text-xs ml-1">(230)</Text>
              </View>
              {/* Feature Icons (Bean, Milk, etc.) */}
              <View className="flex-row gap-x-3">
                <View className="bg-gray-100 p-2 rounded-lg">
                  <Image source={require('../../assets/images/icon.png')} className="w-6 h-6 opacity-50" />
                </View>
              </View>
            </View>
          </View>

          <View className="h-[1px] bg-gray-100 my-6" />

          {/* Description */}
          <View>
            <Text className="text-coffee-dark font-bold text-lg">Description</Text>
            <Text className="text-gray-400 text-sm mt-2 leading-6">
              A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the fo... <Text className="text-coffee-primary font-bold">Read More</Text>
            </Text>
          </View>

          {/* Size Selection */}
          <View className="mt-6 mb-10">
            <Text className="text-coffee-dark font-bold text-lg mb-4">Size</Text>
            <View className="flex-row justify-between">
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  className={`w-[30%] py-3 rounded-xl border items-center ${
                    selectedSize === size ? 'border-coffee-primary bg-coffee-primary/5' : 'border-gray-200'
                  }`}
                >
                  <Text className={`text-base ${selectedSize === size ? 'text-coffee-primary font-bold' : 'text-coffee-dark'}`}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>

      {/* Bottom Buy Bar */}
      <View className="px-8 pt-6 pb-10 bg-white border-t border-gray-100 flex-row justify-between items-center">
        <View>
          <Text className="text-gray-400 text-sm">Price</Text>
          <Text className="text-coffee-primary text-xl font-bold">$ 4.53</Text>
        </View>
        <TouchableOpacity 
          onPress={() => router.push('/cart')}
          className="bg-coffee-primary px-16 py-5 rounded-2xl"
        >
          <Text className="text-white text-lg font-bold">Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}