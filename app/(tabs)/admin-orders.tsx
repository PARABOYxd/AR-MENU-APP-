import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, CircleCheck as CheckCircle, Package, CircleAlert as AlertCircle, TrendingUp } from 'lucide-react-native';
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
    userId: 'user456',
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
    status: 'pending',
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
    tableNumber: 8,
  },
  {
    id: 'ORD003',
    userId: 'user789',
    items: [
      {
        dishId: '3',
        dish: {
          id: '3',
          name: 'Chocolate Soufflé',
          description: 'Decadent chocolate soufflé',
          price: 14.99,
          category: 'Dessert',
          image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
          ingredients: ['Chocolate'],
          allergens: ['Eggs'],
          nutritionalInfo: { calories: 320, protein: 8, carbs: 35, fat: 18 },
          available: true,
          rating: 4.7,
          reviews: 156,
          preparationTime: 20,
        },
        quantity: 1,
        price: 14.99,
      },
    ],
    total: 16.19,
    status: 'ready',
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    tableNumber: 15,
  },
];

const orderStatuses = [
  { id: 'all', name: 'All', icon: Package, color: 'text-neutral-600', bgColor: 'bg-neutral-100' },
  { id: 'pending', name: 'Pending', icon: Clock, color: 'text-warning-600', bgColor: 'bg-warning-100' },
  { id: 'preparing', name: 'Preparing', icon: Package, color: 'text-secondary-600', bgColor: 'bg-secondary-100' },
  { id: 'ready', name: 'Ready', icon: CheckCircle, color: 'text-success-600', bgColor: 'bg-success-100' },
  { id: 'completed', name: 'Completed', icon: CheckCircle, color: 'text-primary-600', bgColor: 'bg-primary-100' },
];

export default function AdminOrdersScreen() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const filteredOrders = orders.filter(order => 
    selectedStatus === 'all' || order.status === selectedStatus
  );

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order =>
      order.id === orderId
        ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
        : order
    ));
  };

  const getOrderStats = () => {
    const stats = {
      all: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      preparing: orders.filter(o => o.status === 'preparing').length,
      ready: orders.filter(o => o.status === 'ready').length,
      completed: orders.filter(o => o.status === 'completed').length,
      totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    };
    return stats;
  };

  const stats = getOrderStats();

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-6 bg-white shadow-sm">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-2xl font-poppins font-bold text-neutral-800">
              Order Management
            </Text>
            <Text className="text-neutral-600 font-inter">
              Track and manage all orders
            </Text>
          </View>
          <TouchableOpacity className="bg-gradient-to-r from-primary-500 to-accent-500 p-3 rounded-2xl">
            <TrendingUp size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View className="flex-row justify-between mb-4">
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-neutral-800">
              {stats.all}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Total Orders
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-warning-600">
              {stats.pending}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Pending
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-secondary-600">
              {stats.preparing}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Preparing
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-success-600">
              ${stats.totalRevenue.toFixed(0)}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Revenue
            </Text>
          </View>
        </View>

        {/* Status Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row space-x-3">
            {orderStatuses.map((status) => (
              <TouchableOpacity
                key={status.id}
                onPress={() => setSelectedStatus(status.id)}
                className={`px-4 py-3 rounded-2xl flex-row items-center ${
                  selectedStatus === status.id
                    ? 'bg-primary-500'
                    : 'bg-white border border-neutral-200'
                }`}
              >
                <status.icon 
                  size={18} 
                  color={selectedStatus === status.id ? 'white' : '#6b7280'} 
                />
                <Text
                  className={`font-inter font-medium ml-2 ${
                    selectedStatus === status.id
                      ? 'text-white'
                      : 'text-neutral-700'
                  }`}
                >
                  {status.name}
                </Text>
                <View className={`ml-2 px-2 py-1 rounded-full ${
                  selectedStatus === status.id
                    ? 'bg-primary-400'
                    : 'bg-neutral-100'
                }`}>
                  <Text className={`font-inter text-xs ${
                    selectedStatus === status.id
                      ? 'text-white'
                      : 'text-neutral-600'
                  }`}>
                    {stats[status.id as keyof typeof stats]}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <Card variant="elevated" padding="none" className="mb-4">
            <TouchableOpacity activeOpacity={0.7}>
              <View className="p-4">
                <View className="flex-row justify-between items-start mb-3">
                  <View>
                    <Text className="text-lg font-poppins font-semibold text-neutral-800">
                      Order #{item.id.slice(-6)}
                    </Text>
                    <Text className="text-neutral-600 font-inter text-sm">
                      Table {item.tableNumber} • {new Date(item.createdAt).toLocaleTimeString()}
                    </Text>
                  </View>
                  
                  <View className="items-end">
                    <Text className="text-lg font-poppins font-bold text-primary-600">
                      ${item.total.toFixed(2)}
                    </Text>
                    <Text className="text-neutral-500 font-inter text-sm">
                      {item.items.length} item{item.items.length !== 1 ? 's' : ''}
                    </Text>
                  </View>
                </View>
                
                <View className="border-t border-neutral-200 pt-3 mb-3">
                  {item.items.slice(0, 2).map((orderItem, index) => (
                    <Text key={index} className="text-neutral-600 font-inter text-sm">
                      {orderItem.quantity}x {orderItem.dish.name}
                    </Text>
                  ))}
                  {item.items.length > 2 && (
                    <Text className="text-neutral-500 font-inter text-sm">
                      +{item.items.length - 2} more items...
                    </Text>
                  )}
                </View>
                
                <View className="flex-row justify-between items-center">
                  <View className={`px-3 py-1 rounded-full ${
                    item.status === 'pending' ? 'bg-warning-100' :
                    item.status === 'preparing' ? 'bg-secondary-100' :
                    item.status === 'ready' ? 'bg-success-100' :
                    'bg-neutral-100'
                  }`}>
                    <Text className={`font-inter text-sm font-medium ${
                      item.status === 'pending' ? 'text-warning-700' :
                      item.status === 'preparing' ? 'text-secondary-700' :
                      item.status === 'ready' ? 'text-success-700' :
                      'text-neutral-600'
                    }`}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Text>
                  </View>
                  
                  <View className="flex-row space-x-2">
                    {item.status === 'pending' && (
                      <TouchableOpacity
                        onPress={() => updateOrderStatus(item.id, 'preparing')}
                        className="bg-secondary-500 px-3 py-1 rounded-xl"
                      >
                        <Text className="text-white font-inter text-sm font-medium">
                          Start Preparing
                        </Text>
                      </TouchableOpacity>
                    )}
                    {item.status === 'preparing' && (
                      <TouchableOpacity
                        onPress={() => updateOrderStatus(item.id, 'ready')}
                        className="bg-success-500 px-3 py-1 rounded-xl"
                      >
                        <Text className="text-white font-inter text-sm font-medium">
                          Mark Ready
                        </Text>
                      </TouchableOpacity>
                    )}
                    {item.status === 'ready' && (
                      <TouchableOpacity
                        onPress={() => updateOrderStatus(item.id, 'completed')}
                        className="bg-primary-500 px-3 py-1 rounded-xl"
                      >
                        <Text className="text-white font-inter text-sm font-medium">
                          Complete
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </Card>
        )}
        ListEmptyComponent={() => (
          <Card className="items-center py-12">
            <AlertCircle size={48} color="#d1d5db" />
            <Text className="text-neutral-500 font-inter text-lg mt-4">
              No orders found
            </Text>
            <Text className="text-neutral-400 font-inter text-sm mt-2 text-center">
              {selectedStatus === 'all' 
                ? 'No orders have been placed yet'
                : `No ${selectedStatus} orders at the moment`
              }
            </Text>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}