import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Clock, User, MapPin } from 'lucide-react-native';
import { Card } from '@/components/UI/Card';
import { Order } from '@/types/restaurant';

interface OrderCardProps {
  order: Order;
  onPress?: () => void;
  showCustomerInfo?: boolean;
}

export function OrderCard({ 
  order, 
  onPress,
  showCustomerInfo = false 
}: OrderCardProps) {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-warning-100 text-warning-700';
      case 'preparing':
        return 'bg-secondary-100 text-secondary-700';
      case 'ready':
        return 'bg-success-100 text-success-700';
      case 'completed':
        return 'bg-neutral-100 text-neutral-600';
      case 'cancelled':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-neutral-100 text-neutral-600';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'preparing':
        return 'Preparing';
      case 'ready':
        return 'Ready';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <Card variant="elevated" className="mb-4">
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <View className="flex-row justify-between items-start mb-3">
          <View>
            <Text className="text-lg font-poppins font-semibold text-neutral-800">
              Order #{order.id.slice(-6)}
            </Text>
            <View className="flex-row items-center mt-1">
              <Clock size={14} color="#6b7280" />
              <Text className="text-neutral-600 font-inter text-sm ml-1">
                {new Date(order.createdAt).toLocaleTimeString()}
              </Text>
            </View>
          </View>
          
          <View className={`px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
            <Text className="font-inter font-medium text-sm">
              {getStatusText(order.status)}
            </Text>
          </View>
        </View>
        
        {showCustomerInfo && (
          <View className="flex-row items-center mb-3">
            <User size={16} color="#6b7280" />
            <Text className="text-neutral-600 font-inter text-sm ml-2">
              Customer ID: {order.userId}
            </Text>
          </View>
        )}
        
        {order.tableNumber && (
          <View className="flex-row items-center mb-3">
            <MapPin size={16} color="#6b7280" />
            <Text className="text-neutral-600 font-inter text-sm ml-2">
              Table {order.tableNumber}
            </Text>
          </View>
        )}
        
        <View className="border-t border-neutral-200 pt-3">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-neutral-600 font-inter">
              {order.items.length} item(s)
            </Text>
            <Text className="text-lg font-poppins font-bold text-primary-600">
              ${order.total.toFixed(2)}
            </Text>
          </View>
          
          <View className="space-y-1">
            {order.items.slice(0, 2).map((item, index) => (
              <Text key={index} className="text-neutral-600 font-inter text-sm">
                {item.quantity}x {item.dish.name}
              </Text>
            ))}
            {order.items.length > 2 && (
              <Text className="text-neutral-500 font-inter text-sm">
                +{order.items.length - 2} more items...
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Card>
  );
}