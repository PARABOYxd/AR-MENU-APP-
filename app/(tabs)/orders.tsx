import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, CircleCheck as CheckCircle, Package, Truck } from 'lucide-react-native';
import { OrderCard } from '@/components/Restaurant/OrderCard';
import { Card } from '@/components/UI/Card';
import { Order } from '@/types/restaurant';

// Mock orders data
const mockOrders: Order[] = [
  {
    id: 'ORD001',
    userId: 'user123',
    items: [
      {
        dishId: '1',
        dish: {
          id: '1',
          name: 'Grilled Salmon',
          description: 'Fresh Atlantic salmon',
          price: 24.99,
          category: 'Main Course',
          image: 'https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg',
          ingredients: ['Salmon'],
          allergens: ['Fish'],
          nutritionalInfo: { calories: 420, protein: 35, carbs: 5, fat: 28 },
          available: true,
          rating: 4.8,
          reviews: 127,
          preparationTime: 15,
        },
        quantity: 2,
        price: 49.98,
      },
    ],
    total: 53.98,
    status: 'preparing',
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
    tableNumber: 12,
  },
  {
    id: 'ORD002',
    userId: 'user123',
    items: [
      {
        dishId: '2',
        dish: {
          id: '2',
          name: 'Truffle Pasta',
          description: 'Homemade pasta with truffle',
          price: 32.99,
          category: 'Main Course',
          image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
          ingredients: ['Pasta'],
          allergens: ['Gluten'],
          nutritionalInfo: { calories: 680, protein: 22, carbs: 85, fat: 28 },
          available: true,
          rating: 4.9,
          reviews: 89,
          preparationTime: 12,
        },
        quantity: 1,
        price: 32.99,
      },
    ],
    total: 35.63,
    status: 'completed',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    tableNumber: 8,
  },
];

const orderStatuses = [
  { id: 'all', name: 'All Orders', icon: Package },
  { id: 'pending', name: 'Pending', icon: Clock },
  { id: 'preparing', name: 'Preparing', icon: Package },
  { id: 'ready', name: 'Ready', icon: CheckCircle },
  { id: 'completed', name: 'Completed', icon: Truck },
];

export default function OrdersScreen() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [orders] = useState<Order[]>(mockOrders);

  const filteredOrders = orders.filter(order => 
    selectedStatus === 'all' || order.status === selectedStatus
  );

  const getStatusStats = () => {
    const stats = {
      all: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      preparing: orders.filter(o => o.status === 'preparing').length,
      ready: orders.filter(o => o.status === 'ready').length,
      completed: orders.filter(o => o.status === 'completed').length,
    };
    return stats;
  };

  const stats = getStatusStats();

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-6 bg-white shadow-sm">
        <Text className="text-2xl font-poppins font-bold text-neutral-800">
          My Orders
        </Text>
        <Text className="text-neutral-600 font-inter">
          Track your order status
        </Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {/* Status Filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            <View className="flex-row space-x-3">
              {orderStatuses.map((status) => (
                <TouchableOpacity
                  key={status.id}
                  onPress={() => setSelectedStatus(status.id)}
                  className={`px-4 py-3 rounded-2xl flex-row items-center min-w-[120px] ${
                    selectedStatus === status.id
                      ? 'bg-primary-500'
                      : 'bg-white border border-neutral-200'
                  }`}
                >
                  <status.icon 
                    size={18} 
                    color={selectedStatus === status.id ? 'white' : '#6b7280'} 
                  />
                  <View className="ml-2">
                    <Text
                      className={`font-inter font-medium text-sm ${
                        selectedStatus === status.id
                          ? 'text-white'
                          : 'text-neutral-700'
                      }`}
                    >
                      {status.name}
                    </Text>
                    <Text
                      className={`font-inter text-xs ${
                        selectedStatus === status.id
                          ? 'text-primary-100'
                          : 'text-neutral-500'
                      }`}
                    >
                      {stats[status.id as keyof typeof stats]}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Orders List */}
          {filteredOrders.length > 0 ? (
            <FlatList
              data={filteredOrders}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <OrderCard
                  order={item}
                  onPress={() => {
                    console.log('View order details:', item.id);
                  }}
                />
              )}
            />
          ) : (
            <Card className="items-center py-12">
              <Package size={48} color="#d1d5db" />
              <Text className="text-neutral-500 font-inter text-lg mt-4">
                No orders found
              </Text>
              <Text className="text-neutral-400 font-inter text-sm mt-2 text-center">
                {selectedStatus === 'all' 
                  ? 'You haven\'t placed any orders yet'
                  : `No ${selectedStatus} orders at the moment`
                }
              </Text>
            </Card>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}