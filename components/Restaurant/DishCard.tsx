import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Star, Clock, ChefHat } from 'lucide-react-native';
import { Card } from '@/components/UI/Card';
import { Dish } from '@/types/restaurant';

interface DishCardProps {
  dish: Dish;
  onPress?: () => void;
  onAddToCart?: () => void;
  showAddButton?: boolean;
}

export function DishCard({ 
  dish, 
  onPress, 
  onAddToCart, 
  showAddButton = true 
}: DishCardProps) {
  return (
    <Card variant="elevated" padding="none" className="mb-4">
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <Image 
          source={{ uri: dish.image }}
          className="w-full h-48 rounded-t-2xl"
          resizeMode="cover"
        />
        
        <View className="p-4">
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 flex-1">
              {dish.name}
            </Text>
            <Text className="text-xl font-poppins font-bold text-primary-600 ml-2">
              ${dish.price.toFixed(2)}
            </Text>
          </View>
          
          <Text 
            className="text-neutral-600 font-inter text-sm mb-3" 
            numberOfLines={2}
          >
            {dish.description}
          </Text>
          
          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center">
              <Star size={16} color="#f59e0b" fill="#f59e0b" />
              <Text className="text-neutral-600 font-inter text-sm ml-1">
                {dish.rating.toFixed(1)} ({dish.reviews})
              </Text>
            </View>
            
            <View className="flex-row items-center">
              <Clock size={16} color="#6b7280" />
              <Text className="text-neutral-600 font-inter text-sm ml-1">
                {dish.preparationTime}min
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <ChefHat size={16} color="#14b8a6" />
              <Text className="text-primary-600 font-inter text-sm font-medium ml-1">
                {dish.category}
              </Text>
            </View>
            
            {!dish.available && (
              <View className="bg-red-100 px-2 py-1 rounded-full">
                <Text className="text-red-600 font-inter text-xs font-medium">
                  Unavailable
                </Text>
              </View>
            )}
          </View>
          
          {showAddButton && dish.available && (
            <TouchableOpacity
              onPress={onAddToCart}
              className="bg-primary-500 rounded-xl py-2 mt-4 active:bg-primary-600"
            >
              <Text className="text-white font-inter font-semibold text-center">
                Add to Cart
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Card>
  );
}