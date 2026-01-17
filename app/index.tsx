import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ImageBackground, Text, View } from 'react-native';
import { PrimaryButton } from '../components/ui/button';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" />
      
      <ImageBackground
        // Using the exact filename from your uploaded assets
        source={require('../assets/images/BackgroundImage.png')}
        className="flex-1"
        resizeMode="cover"
      >
        {/* Dark Gradient Overlay for the bottom text area */}
        <View className="flex-1 justify-end">
          <View className="bg-black/40 px-8 pt-10 pb-12">
            
            <Text className="text-white text-4xl font-bold text-center leading-[50px]">
              Fall in Love with Coffee in Blissful Delight!
            </Text>
            
            <Text className="text-gray-400 text-center text-base mt-4 mb-10 leading-6">
              Welcome to our cozy coffee corner, where every cup is a delightful for you.
            </Text>

            <PrimaryButton 
              title="Get Started" 
              onPress={() => router.push('/(tabs)/home')} 
            />
            
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}