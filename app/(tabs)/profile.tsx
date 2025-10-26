import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Bell, CreditCard, Circle as HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';

const menuItems = [
  {
    id: 'notifications',
    title: 'Notifications',
    subtitle: 'Manage your notification preferences',
    icon: Bell,
    color: 'text-primary-600',
    bgColor: 'bg-primary-100',
  },
  {
    id: 'payment',
    title: 'Payment Methods',
    subtitle: 'Manage your payment options',
    icon: CreditCard,
    color: 'text-accent-600',
    bgColor: 'bg-accent-100',
  },
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'App preferences and privacy',
    icon: Settings,
    color: 'text-secondary-600',
    bgColor: 'bg-secondary-100',
  },
  {
    id: 'help',
    title: 'Help & Support',
    subtitle: 'Get help and contact support',
    icon: HelpCircle,
    color: 'text-success-600',
    bgColor: 'bg-success-100',
  },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const handleMenuPress = (itemId: string) => {
    console.log('Menu item pressed:', itemId);
    // Handle navigation to different screens
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-6 bg-white shadow-sm">
        <Text className="text-2xl font-poppins font-bold text-neutral-800">
          Profile
        </Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {/* User Info Card */}
          <Card variant="elevated" className="p-6 mb-6">
            <View className="flex-row items-center">
              <View className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl items-center justify-center mr-4">
                <User size={32} color="white" />
              </View>
              
              <View className="flex-1">
                <Text className="text-xl font-poppins font-bold text-neutral-800">
                  {user?.name || 'Guest User'}
                </Text>
                <Text className="text-neutral-600 font-inter">
                  {user?.email || 'guest@example.com'}
                </Text>
                <View className="mt-2">
                  <View className={`px-3 py-1 rounded-full self-start ${
                    user?.role === 'admin' 
                      ? 'bg-secondary-100' 
                      : 'bg-primary-100'
                  }`}>
                    <Text className={`font-inter text-sm font-medium ${
                      user?.role === 'admin' 
                        ? 'text-secondary-700' 
                        : 'text-primary-700'
                    }`}>
                      {user?.role === 'admin' ? 'Administrator' : 'Customer'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Card>

          {/* Menu Items */}
          <View className="space-y-3 mb-6">
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleMenuPress(item.id)}
                activeOpacity={0.7}
              >
                <Card variant="elevated" className="p-4">
                  <View className="flex-row items-center">
                    <View className={`p-3 rounded-xl ${item.bgColor} mr-4`}>
                      <item.icon size={24} color="#6b7280" />
                    </View>
                    
                    <View className="flex-1">
                      <Text className="text-lg font-poppins font-semibold text-neutral-800">
                        {item.title}
                      </Text>
                      <Text className="text-neutral-600 font-inter text-sm">
                        {item.subtitle}
                      </Text>
                    </View>
                    
                    <ChevronRight size={20} color="#9ca3af" />
                  </View>
                </Card>
              </TouchableOpacity>
            ))}
          </View>

          {/* Account Stats */}
          <Card variant="elevated" className="p-6 mb-6">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-4">
              Account Statistics
            </Text>
            
            <View className="flex-row justify-between">
              <View className="items-center flex-1">
                <Text className="text-2xl font-poppins font-bold text-primary-600">
                  12
                </Text>
                <Text className="text-neutral-600 font-inter text-sm">
                  Orders Placed
                </Text>
              </View>
              
              <View className="items-center flex-1">
                <Text className="text-2xl font-poppins font-bold text-accent-600">
                  $247
                </Text>
                <Text className="text-neutral-600 font-inter text-sm">
                  Total Spent
                </Text>
              </View>
              
              <View className="items-center flex-1">
                <Text className="text-2xl font-poppins font-bold text-success-600">
                  4.8
                </Text>
                <Text className="text-neutral-600 font-inter text-sm">
                  Avg Rating
                </Text>
              </View>
            </View>
          </Card>

          {/* Logout Button */}
          <Button
            title="Sign Out"
            onPress={handleLogout}
            variant="danger"
            icon={<LogOut size={20} color="white" />}
            fullWidth
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}