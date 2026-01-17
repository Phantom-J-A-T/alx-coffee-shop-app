import { useRouter } from 'expo-router';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CoffeeCard } from '../../components/ui/CoffeeCard';

const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('All Coffee');
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-coffee-cream" showsVerticalScrollIndicator={false}>
      {/* Dark Top Section */}
      <View className="bg-coffee-dark px-8 pt-4 pb-24">
        <SafeAreaView>
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-gray-400 text-sm">Location</Text>
              <Text className="text-white text-base font-semibold">Bilzen, Tanjungbalai ⌄</Text>
            </View>
            <View className="w-12 h-12 rounded-xl bg-gray-600 overflow-hidden">
               <Image source={{ uri: 'https://i.pravatar.cc/150?u=brooklyn' }} className="w-full h-full" />
            </View>
          </View>

          {/* Search Bar */}
          <View className="flex-row gap-x-3">
            <View className="flex-1 flex-row items-center bg-coffee-secondary rounded-2xl px-4 h-14">
              <Search color="#FFF" size={20} />
              <TextInput 
                placeholder="Search coffee" 
                placeholderTextColor="#989898"
                className="flex-1 ml-3 text-white"
              />
            </View>
            <TouchableOpacity className="bg-coffee-primary w-14 h-14 rounded-2xl items-center justify-center">
              <SlidersHorizontal color="#FFF" size={20} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>

      {/* Promo Banner (Overlapping the dark section) */}
      <View className="px-8 -mt-16">
        <Image 
          source={require('../../assets/images/Banner.png')} 
          className="w-full h-36 rounded-3xl"
          resizeMode="cover"
        />
      </View>

      {/* Category List */}
      <View className="mt-8">
        <FlatList
          horizontal
          data={categories}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 32 }}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => setActiveTab(item)}
              className={`mr-4 px-4 py-2 rounded-xl ${activeTab === item ? 'bg-coffee-primary' : 'bg-white'}`}
            >
              <Text className={`font-semibold ${activeTab === item ? 'text-white' : 'text-coffee-dark'}`}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Coffee Grid Placeholder */}
      <View className="px-8 mt-6 flex-row flex-wrap justify-between">
         {/* We will build the CoffeeCard component next */}
         <Text className="text-coffee-dark font-bold text-lg">Recommended for you</Text>
      {/* ... previous Header, Search, and Category code ... */}

      {/* Coffee Grid */}
      <View className="px-8 mt-6 flex-row flex-wrap justify-between">
        <CoffeeCard 
          title="Caffe Mocha"
          description="Deep Foam"
          price="4.53"
          rating="4.8"
          image={require('../../assets/images/MochaImage.png')}
          onPress={() => router.push('/product/mocha')}
        />
        <CoffeeCard 
          title="Flat White"
          description="Espresso"
          price="3.53"
          rating="4.8"
          image={require('../../assets/images/FlatWhiteImage.png')}
          onPress={() => router.push('/product/flat-white')}
        />
        {/* You can add more cards here as needed */}
        <CoffeeCard 
          title="Heart Mocha"
          description="Deep Foam"
          price="4.53"  
          rating="4.5"
          image={require('../../assets/images/HeartCoffee.png')}
          onPress={() => router.push('/product/heart-coffee')}
          />
        <CoffeeCard
          title="Cappuccino"
          description="Espresso"
          price="3.53"
          rating="4.7"
          image={require('../../assets/images/BlackCoffee.png')}
          onPress={() => router.push('/product/black-coffee')}
        />
      </View>
      
      {/* Bottom padding for the Tab Bar */}
      <View className="h-24" />
      </View>
    </ScrollView>
  );
}