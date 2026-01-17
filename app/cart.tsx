import { useRouter } from 'expo-router';
import { ChevronLeft, Edit3, MessageSquare, Minus, Plus, Wallet } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function OrderScreen() {
  const router = useRouter();
  const [orderType, setOrderType] = useState('Deliver');
  const [quantity, setQuantity] = useState(1);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row justify-between items-center px-8 py-4">
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color="#2F2D2C" size={28} />
        </TouchableOpacity>
        <Text className="text-coffee-dark text-lg font-bold">Order</Text>
        <View className="w-7" />
      </View>

      <ScrollView className="flex-1 px-8" showsVerticalScrollIndicator={false}>
        {/* Deliver / Pick Up Toggle */}
        <View className="bg-gray-100 p-1 rounded-2xl flex-row mt-4">
          {['Deliver', 'Pick Up'].map((type) => (
            <TouchableOpacity
              key={type}
              onPress={() => setOrderType(type)}
              className={`flex-1 py-3 rounded-xl items-center ${
                orderType === type ? 'bg-coffee-primary' : ''
              }`}
            >
              <Text className={`font-bold ${orderType === type ? 'text-white' : 'text-gray-500'}`}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Delivery Address */}
        <View className="mt-8">
          <Text className="text-coffee-dark text-lg font-bold">Delivery Address</Text>
          <Text className="text-coffee-dark font-bold mt-4">Jl. Kpg Sutoyo</Text>
          <Text className="text-gray-400 text-sm mt-1">Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.</Text>
          
          <View className="flex-row gap-x-3 mt-4">
            <TouchableOpacity className="flex-row items-center border border-gray-200 rounded-full px-4 py-2">
              <Edit3 size={16} color="#2F2D2C" />
              <Text className="ml-2 text-coffee-dark text-xs">Edit Address</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center border border-gray-200 rounded-full px-4 py-2">
              <MessageSquare size={16} color="#2F2D2C" />
              <Text className="ml-2 text-coffee-dark text-xs">Add Note</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="h-[1px] bg-gray-100 my-8" />

        {/* Order Item */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Image 
              source={require('../assets/images/MochaImage.png')} 
              className="w-14 h-14 rounded-xl"
            />
            <View className="ml-4">
              <Text className="text-coffee-dark font-bold text-base">Caffe Mocha</Text>
              <Text className="text-gray-400 text-xs">Deep Foam</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-x-4">
            <TouchableOpacity 
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full border border-gray-200 items-center justify-center"
            >
              <Minus size={16} color="#2F2D2C" />
            </TouchableOpacity>
            <Text className="text-coffee-dark font-bold text-base">{quantity}</Text>
            <TouchableOpacity 
              onPress={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full border border-gray-200 items-center justify-center"
            >
              <Plus size={16} color="#2F2D2C" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Discount Section */}
        <TouchableOpacity className="flex-row items-center justify-between bg-white border border-gray-100 p-4 rounded-2xl mt-8">
          <View className="flex-row items-center">
            <Text className="text-coffee-primary font-bold">%</Text>
            <Text className="text-coffee-dark font-bold ml-3">1 Discount is Applied</Text>
          </View>
          <ChevronLeft size={20} color="#2F2D2C" className="rotate-180" />
        </TouchableOpacity>

        {/* Payment Summary */}
        <View className="mt-8 mb-10">
          <Text className="text-coffee-dark text-lg font-bold mb-4">Payment Summary</Text>
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-500">Price</Text>
            <Text className="text-coffee-dark font-bold">$ 4.53</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-500">Delivery Fee</Text>
            <View className="flex-row">
              <Text className="text-gray-400 line-through mr-2">$ 2.0</Text>
              <Text className="text-coffee-dark font-bold">$ 1.0</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Payment Bar */}
      <View className="px-8 pt-6 pb-10 bg-white border-t border-gray-100">
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <Wallet color="#C67C4E" size={24} />
            <View className="ml-3">
              <Text className="text-coffee-dark font-bold">Cash/Wallet</Text>
              <Text className="text-coffee-primary font-bold text-xs">$ 5.53</Text>
            </View>
          </View>
          <ChevronLeft size={20} color="#2F2D2C" className="rotate-270" />
        </View>
        
        <TouchableOpacity 
          onPress={() => router.push('/delivery')}
          className="bg-coffee-primary w-full py-5 rounded-2xl items-center"
        >
          <Text className="text-white text-lg font-bold">Order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}