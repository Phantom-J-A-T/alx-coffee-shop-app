import { Plus, Star } from 'lucide-react-native';
import React from 'react';
import { Image, ImageSourcePropType, Text, TouchableOpacity, View } from 'react-native';

interface CoffeeCardProps {
  image: ImageSourcePropType;
  title: string;
  description: string;
  price: string;
  rating: string;
  onPress: () => void;
}

export const CoffeeCard = ({ image, title, description, price, rating, onPress }: CoffeeCardProps) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={onPress}
      className="bg-white p-3 rounded-[24px] w-[47%] mb-4 shadow-sm"
    >
      {/* Image & Rating */}
      <View className="relative">
        <Image 
          source={image} 
          className="w-full h-32 rounded-2xl" 
          resizeMode="cover" 
        />
        <View className="absolute top-2 right-2 flex-row items-center bg-black/20 px-2 py-1 rounded-bl-2xl rounded-tr-xl">
          <Star size={10} color="#FBBE21" fill="#FBBE21" />
          <Text className="text-white text-[10px] font-bold ml-1">{rating}</Text>
        </View>
      </View>

      {/* Details */}
      <View className="mt-3">
        <Text className="text-coffee-dark font-bold text-base" numberOfLines={1}>
          {title}
        </Text>
        <Text className="text-gray-400 text-xs mt-1">
          {description}
        </Text>
      </View>

      {/* Price & Action */}
      <View className="flex-row justify-between items-center mt-3">
        <Text className="text-coffee-dark font-bold text-lg">
          $ {price}
        </Text>
        <TouchableOpacity 
          className="bg-coffee-primary p-2 rounded-xl"
        >
          <Plus size={16} color="white" strokeWidth={3} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};