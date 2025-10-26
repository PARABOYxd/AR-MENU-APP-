import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Bell, Shield, Database, ChartBar as BarChart3, Users, LogOut, ChevronRight, Smartphone, Globe, CreditCard } from 'lucide-react-native';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';

const settingsGroups = [
  {
    title: 'Restaurant Management',
    items: [
      {
        id: 'restaurant-info',
        title: 'Restaurant Information',
        subtitle: 'Update restaurant details and hours',
        icon: Globe,
        color: 'text-primary-600',
        bgColor: 'bg-primary-100',
      },
      {
        id: 'staff-management',
        title: 'Staff Management',
        subtitle: 'Manage staff accounts and permissions',
        icon: Users,
        color: 'text-secondary-600',
        bgColor: 'bg-secondary-100',
      },
      {
        id: 'payment-settings',
        title: 'Payment Settings',
        subtitle: 'Configure payment methods and pricing',
        icon: CreditCard,
        color: 'text-accent-600',
        bgColor: 'bg-accent-100',
      },
    ],
  },
  {
    title: 'System & Analytics',
    items: [
      {
        id: 'analytics',
        title: 'Analytics & Reports',
        subtitle: 'View detailed business analytics',
        icon: BarChart3,
        color: 'text-success-600',
        bgColor: 'bg-success-100',
      },
      {
        id: 'database',
        title: 'Database Management',
        subtitle: 'Backup and restore data',
        icon: Database,
        color: 'text-warning-600',
        bgColor: 'bg-warning-100',
      },
      {
        id: 'notifications',
        title: 'Notification Settings',
        subtitle: 'Configure alerts and notifications',
        icon: Bell,
        color: 'text-tertiary-600',
        bgColor: 'bg-tertiary-100',
      },
    ],
  },
  {
    title: 'Security & Privacy',
    items: [
      {
        id: 'security',
        title: 'Security Settings',
        subtitle: 'Manage security and access controls',
        icon: Shield,
        color: 'text-red-600',
        bgColor: 'bg-red-100',
      },
      {
        id: 'app-settings',
        title: 'App Configuration',
        subtitle: 'Configure app behavior and features',
        icon: Smartphone,
        color: 'text-purple-600',
        bgColor: 'bg-purple-100',
      },
    ],
  },
];

export default function AdminSettingsScreen() {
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

  const handleSettingPress = (itemId: string) => {
    console.log('Setting pressed:', itemId);
    // Handle navigation to different settings screens
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-6 bg-white shadow-sm">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-2xl font-poppins font-bold text-neutral-800">
              Settings
            </Text>
            <Text className="text-neutral-600 font-inter">
              Manage your restaurant settings
            </Text>
          </View>
          <TouchableOpacity className="bg-gradient-to-r from-primary-500 to-accent-500 p-3 rounded-2xl">
            <Settings size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {/* Admin Info Card */}
          <Card variant="elevated" className="p-6 mb-6">
            <View className="flex-row items-center">
              <View className="w-16 h-16 bg-gradient-to-r from-secondary-500 to-tertiary-500 rounded-2xl items-center justify-center mr-4">
                <Shield size={32} color="white" />
              </View>
              
              <View className="flex-1">
                <Text className="text-xl font-poppins font-bold text-neutral-800">
                  {user?.name || 'Admin User'}
                </Text>
                <Text className="text-neutral-600 font-inter">
                  {user?.email || 'admin@restaurant.com'}
                </Text>
                <View className="mt-2">
                  <View className="bg-secondary-100 px-3 py-1 rounded-full self-start">
                    <Text className="text-secondary-700 font-inter text-sm font-medium">
                      Administrator
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Card>

          {/* Settings Groups */}
          {settingsGroups.map((group, groupIndex) => (
            <View key={groupIndex} className="mb-6">
              <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-3 px-2">
                {group.title}
              </Text>
              
              <View className="space-y-3">
                {group.items.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => handleSettingPress(item.id)}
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
            </View>
          ))}

          {/* System Status */}
          <Card variant="elevated" className="p-6 mb-6">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-4">
              System Status
            </Text>
            
            <View className="space-y-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-neutral-700 font-inter">
                  Server Status
                </Text>
                <View className="flex-row items-center">
                  <View className="w-2 h-2 bg-success-500 rounded-full mr-2" />
                  <Text className="text-success-600 font-inter font-medium">
                    Online
                  </Text>
                </View>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text className="text-neutral-700 font-inter">
                  Database
                </Text>
                <View className="flex-row items-center">
                  <View className="w-2 h-2 bg-success-500 rounded-full mr-2" />
                  <Text className="text-success-600 font-inter font-medium">
                    Connected
                  </Text>
                </View>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text className="text-neutral-700 font-inter">
                  Last Backup
                </Text>
                <Text className="text-neutral-600 font-inter">
                  2 hours ago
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