import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react-native';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { OrderItem } from '@/types/restaurant';

// Mock cart data
const mockCartItems: OrderItem[] = [
  {
    dishId: '1',
    dish: {
      id: '1',
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon grilled to perfection',
      price: 24.99,
      category: 'Main Course',
      image: 'https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg?auto=compress&cs=tinysrgb&w=800',
      ingredients: ['Salmon', 'Herbs', 'Lemon'],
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
  {
    dishId: '2',
    dish: {
      id: '2',
      name: 'Truffle Pasta',
      description: 'Homemade pasta with black truffle',
      price: 32.99,
      category: 'Main Course',
      image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
      ingredients: ['Pasta', 'Black Truffle', 'Parmesan'],
      allergens: ['Gluten', 'Dairy'],
      nutritionalInfo: { calories: 680, protein: 22, carbs: 85, fat: 28 },
      available: true,
      rating: 4.9,
      reviews: 89,
      preparationTime: 12,
    },
    quantity: 1,
    price: 32.99,
  },
];

export default function CartScreen() {
  const [cartItems, setCartItems] = useState<OrderItem[]>(mockCartItems);

  const updateQuantity = (dishId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(items => items.filter(item => item.dishId !== dishId));
    } else {
      setCartItems(items =>
        items.map(item =>
          item.dishId === dishId
            ? { ...item, quantity: newQuantity, price: item.dish.price * newQuantity }
            : item
        )
      );
    }
  };

  const removeItem = (dishId: string) => {
    setCartItems(items => items.filter(item => item.dishId !== dishId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    console.log('Proceeding to checkout...');
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-neutral-50">
        <View className="px-4 py-6 bg-white shadow-sm">
          <Text className="text-2xl font-poppins font-bold text-neutral-800">
            Your Cart
          </Text>
        </View>
        
        <View className="flex-1 items-center justify-center px-4">
          <ShoppingCart size={64} color="#d1d5db" />
          <Text className="text-xl font-poppins font-semibold text-neutral-600 mt-4 mb-2">
            Your cart is empty
          </Text>
          <Text className="text-neutral-500 font-inter text-center">
            Add some delicious dishes to get started
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-6 bg-white shadow-sm">
        <Text className="text-2xl font-poppins font-bold text-neutral-800">
          Your Cart
        </Text>
        <Text className="text-neutral-600 font-inter">
          {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          {/* Cart Items */}
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.dishId}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Card variant="elevated" padding="none" className="mb-4">
                <View className="p-4">
                  <View className="flex-row">
                    <View className="w-20 h-20 bg-neutral-200 rounded-xl mr-4">
                      {/* Placeholder for dish image */}
                    </View>
                    
                    <View className="flex-1">
                      <View className="flex-row justify-between items-start mb-2">
                        <Text className="text-lg font-poppins font-semibold text-neutral-800 flex-1">
                          {item.dish.name}
                        </Text>
                        <TouchableOpacity
                          onPress={() => removeItem(item.dishId)}
                          className="p-1"
                        >
                          <Trash2 size={18} color="#ef4444" />
                        </TouchableOpacity>
                      </View>
                      
                      <Text className="text-neutral-600 font-inter text-sm mb-3">
                        ${item.dish.price.toFixed(2)} each
                      </Text>
                      
                      <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center bg-neutral-100 rounded-xl">
                          <TouchableOpacity
                            onPress={() => updateQuantity(item.dishId, item.quantity - 1)}
                            className="p-2"
                          >
                            <Minus size={16} color="#6b7280" />
                          </TouchableOpacity>
                          <Text className="px-4 py-2 font-inter font-semibold text-neutral-800">
                            {item.quantity}
                          </Text>
                          <TouchableOpacity
                            onPress={() => updateQuantity(item.dishId, item.quantity + 1)}
                            className="p-2"
                          >
                            <Plus size={16} color="#6b7280" />
                          </TouchableOpacity>
                        </View>
                        
                        <Text className="text-lg font-poppins font-bold text-primary-600">
                          ${item.price.toFixed(2)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </Card>
            )}
          />

          {/* Order Summary */}
          <Card variant="elevated" className="p-6 mt-4">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-4">
              Order Summary
            </Text>
            
            <View className="space-y-3">
              <View className="flex-row justify-between">
                <Text className="text-neutral-600 font-inter">Subtotal</Text>
                <Text className="font-inter font-semibold text-neutral-800">
                  ${subtotal.toFixed(2)}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text className="text-neutral-600 font-inter">Tax (8%)</Text>
                <Text className="font-inter font-semibold text-neutral-800">
                  ${tax.toFixed(2)}
                </Text>
              </View>
              
              <View className="border-t border-neutral-200 pt-3">
                <View className="flex-row justify-between">
                  <Text className="text-lg font-poppins font-bold text-neutral-800">
                    Total
                  </Text>
                  <Text className="text-lg font-poppins font-bold text-primary-600">
                    ${total.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View className="px-4 py-6 bg-white border-t border-neutral-200">
        <Button
          title="Proceed to Checkout"
          onPress={handleCheckout}
          icon={<CreditCard size={20} color="white" />}
          fullWidth
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}