import { Tabs } from 'expo-router';
import { Home } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: false,
      tabBarActiveTintColor: '#C67C4E', // Your coffee-primary color
      tabBarStyle: { backgroundColor: '#F9F2ED' } // Cream background
    }}>
      <Tabs.Screen 
        name="home" 
        options={{ title: 'Home', tabBarIcon: ({ color }) => <Home color={color} /> }} 
      />
      {/* Other tabs will be added as we go */}
    </Tabs>
  );
}