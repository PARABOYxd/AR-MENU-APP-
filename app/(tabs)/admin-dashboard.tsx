import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChartBar as BarChart3, TrendingUp, Users, ShoppingBag, Clock, Star } from 'lucide-react-native';
import { Card } from '@/components/UI/Card';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';

const statsData = [
  {
    id: 1,
    title: 'Total Revenue',
    value: '$12,847',
    change: '+12.5%',
    icon: TrendingUp,
    color: 'text-success-600',
    bgColor: 'bg-success-100',
  },
  {
    id: 2,
    title: 'Active Orders',
    value: '24',
    change: '+3',
    icon: ShoppingBag,
    color: 'text-primary-600',
    bgColor: 'bg-primary-100',
  },
  {
    id: 3,
    title: 'Customers Today',
    value: '89',
    change: '+18%',
    icon: Users,
    color: 'text-secondary-600',
    bgColor: 'bg-secondary-100',
  },
  {
    id: 4,
    title: 'Avg. Prep Time',
    value: '12 min',
    change: '-2 min',
    icon: Clock,
    color: 'text-warning-600',
    bgColor: 'bg-warning-100',
  },
];

const recentOrders = [
  { id: '#001', customer: 'John Doe', amount: '$45.99', status: 'preparing', time: '5 min ago' },
  { id: '#002', customer: 'Jane Smith', amount: '$32.50', status: 'ready', time: '8 min ago' },
  { id: '#003', customer: 'Bob Wilson', amount: '$67.25', status: 'completed', time: '12 min ago' },
];

export default function AdminDashboardScreen() {
  const { user } = useAuth();
  const router = useRouter();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing':
        return 'bg-warning-100 text-warning-700';
      case 'ready':
        return 'bg-success-100 text-success-700';
      case 'completed':
        return 'bg-neutral-100 text-neutral-600';
      default:
        return 'bg-neutral-100 text-neutral-600';
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-4 py-6 bg-white shadow-sm">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-2xl font-poppins font-bold text-neutral-800">
                Dashboard
              </Text>
              <Text className="text-neutral-600 font-inter">
                Welcome back, {user?.name}
              </Text>
            </View>
            <TouchableOpacity className="bg-gradient-to-r from-primary-500 to-accent-500 p-3 rounded-2xl">
              <BarChart3 size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-4 py-6 space-y-6">
          {/* Stats Grid */}
          <View className="flex-row flex-wrap justify-between">
            {statsData.map((stat) => (
              <View key={stat.id} className="w-[48%] mb-4">
                <Card variant="elevated" className="p-4">
                  <View className="flex-row items-center justify-between mb-3">
                    <View className={`p-2 rounded-xl ${stat.bgColor}`}>
                      <stat.icon size={20} color="#6b7280" />
                    </View>
                    <Text className={`text-sm font-inter font-medium ${stat.color}`}>
                      {stat.change}
                    </Text>
                  </View>
                  <Text className="text-2xl font-poppins font-bold text-neutral-800 mb-1">
                    {stat.value}
                  </Text>
                  <Text className="text-neutral-600 font-inter text-sm">
                    {stat.title}
                  </Text>
                </Card>
              </View>
            ))}
          </View>

          {/* Quick Actions */}
          <Card variant="elevated" className="p-6">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-4">
              Quick Actions
            </Text>
            <View className="space-y-3">
              <TouchableOpacity onPress={() => router.push('admin/add-dish')} className="bg-primary-500 rounded-xl py-3 px-4 active:bg-primary-600">
                <Text className="text-white font-inter font-semibold">
                  Add New Dish
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-accent-500 rounded-xl py-3 px-4 active:bg-accent-600">
                <Text className="text-white font-inter font-semibold">
                  View All Orders
                </Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-secondary-500 rounded-xl py-3 px-4 active:bg-secondary-600">
                <Text className="text-white font-inter font-semibold">
                  Analytics Report
                </Text>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Recent Orders */}
          <Card variant="elevated" className="p-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-poppins font-semibold text-neutral-800">
                Recent Orders
              </Text>
              <TouchableOpacity>
                <Text className="text-primary-600 font-inter font-medium">
                  View All
                </Text>
              </TouchableOpacity>
            </View>

            <View className="space-y-3">
              {recentOrders.map((order) => (
                <View
                  key={order.id}
                  className="flex-row items-center justify-between p-3 bg-neutral-50 rounded-xl"
                >
                  <View className="flex-1">
                    <Text className="font-poppins font-semibold text-neutral-800">
                      {order.id} - {order.customer}
                    </Text>
                    <Text className="text-neutral-600 font-inter text-sm">
                      {order.time}
                    </Text>
                  </View>

                  <View className="items-end">
                    <Text className="font-poppins font-bold text-primary-600 mb-1">
                      {order.amount}
                    </Text>
                    <View className={`px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                      <Text className="font-inter text-xs font-medium capitalize">
                        {order.status}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </Card>

          {/* Performance Metrics */}
          <Card variant="elevated" className="p-6">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-4">
              Today's Performance
            </Text>

            <View className="space-y-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Star size={20} color="#f59e0b" fill="#f59e0b" />
                  <Text className="text-neutral-700 font-inter ml-2">
                    Customer Rating
                  </Text>
                </View>
                <Text className="font-poppins font-bold text-neutral-800">
                  4.8/5.0
                </Text>
              </View>

              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Clock size={20} color="#6b7280" />
                  <Text className="text-neutral-700 font-inter ml-2">
                    Orders Completed
                  </Text>
                </View>
                <Text className="font-poppins font-bold text-neutral-800">
                  47/52
                </Text>
              </View>

              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <TrendingUp size={20} color="#10b981" />
                  <Text className="text-neutral-700 font-inter ml-2">
                    Revenue Growth
                  </Text>
                </View>
                <Text className="font-poppins font-bold text-success-600">
                  +12.5%
                </Text>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}