import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, ListFilter as Filter, Sparkles } from 'lucide-react-native';
import { DishCard } from '@/components/Restaurant/DishCard';
import { DishPreview3D } from '@/components/AR/DishPreview3D';
import { Card } from '@/components/UI/Card';
import { useAuth } from '@/contexts/AuthContext';
import { Dish } from '@/types/restaurant';

// Mock data
const mockDishes: Dish[] = [
  {
    id: '1',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection with herbs and lemon',
    price: 24.99,
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: ['Salmon', 'Herbs', 'Lemon', 'Olive Oil'],
    allergens: ['Fish'],
    nutritionalInfo: { calories: 420, protein: 35, carbs: 5, fat: 28 },
    available: true,
    rating: 4.8,
    reviews: 127,
    preparationTime: 15,
  },
  {
    id: '2',
    name: 'Truffle Pasta',
    description: 'Homemade pasta with black truffle and parmesan cheese',
    price: 32.99,
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: ['Pasta', 'Black Truffle', 'Parmesan', 'Butter'],
    allergens: ['Gluten', 'Dairy'],
    nutritionalInfo: { calories: 680, protein: 22, carbs: 85, fat: 28 },
    available: true,
    rating: 4.9,
    reviews: 89,
    preparationTime: 12,
  },
  {
    id: '3',
    name: 'Chocolate Soufflé',
    description: 'Decadent chocolate soufflé with vanilla ice cream',
    price: 14.99,
    category: 'Dessert',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800',
    ingredients: ['Dark Chocolate', 'Eggs', 'Sugar', 'Vanilla Ice Cream'],
    allergens: ['Eggs', 'Dairy'],
    nutritionalInfo: { calories: 320, protein: 8, carbs: 35, fat: 18 },
    available: true,
    rating: 4.7,
    reviews: 156,
    preparationTime: 20,
  },
];

const categories = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'appetizer', name: 'Appetizers', icon: '🥗' },
  { id: 'main', name: 'Main Course', icon: '🍖' },
  { id: 'dessert', name: 'Desserts', icon: '🍰' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
];

export default function MenuScreen() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const filteredDishes = mockDishes.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           dish.category.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-4 bg-white shadow-sm">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-2xl font-poppins font-bold text-neutral-800">
              Welcome back!
            </Text>
            <Text className="text-neutral-600 font-inter">
              {user?.name || 'Guest'}
            </Text>
          </View>
          <TouchableOpacity className="bg-gradient-to-r from-primary-500 to-accent-500 p-3 rounded-2xl">
            <Sparkles size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-neutral-100 rounded-2xl px-4 py-3 mb-4">
          <Search size={20} color="#6b7280" />
          <TextInput
            placeholder="Search dishes..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-3 font-inter text-neutral-800"
            placeholderTextColor="#9ca3af"
          />
          <TouchableOpacity>
            <Filter size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row space-x-3">
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full flex-row items-center ${
                  selectedCategory === category.id
                    ? 'bg-primary-500'
                    : 'bg-neutral-200'
                }`}
              >
                <Text className="mr-2">{category.icon}</Text>
                <Text
                  className={`font-inter font-medium ${
                    selectedCategory === category.id
                      ? 'text-white'
                      : 'text-neutral-700'
                  }`}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* 3D Preview Modal */}
      {selectedDish && (
        <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/50 z-50 items-center justify-center">
          <View className="m-4 max-w-sm">
            <DishPreview3D
              modelUrl={selectedDish.model3D}
              dishName={selectedDish.name}
            />
            <TouchableOpacity
              onPress={() => setSelectedDish(null)}
              className="bg-primary-500 rounded-2xl py-3 mt-4"
            >
              <Text className="text-white font-inter font-semibold text-center">
                Close Preview
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Dishes List */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            onPress={() => setSelectedDish(item)}
            onAddToCart={() => {
              // Handle add to cart
              console.log('Added to cart:', item.name);
            }}
          />
        )}
        ListEmptyComponent={() => (
          <Card className="items-center py-12">
            <Text className="text-neutral-500 font-inter text-lg">
              No dishes found
            </Text>
            <Text className="text-neutral-400 font-inter text-sm mt-2">
              Try adjusting your search or filters
            </Text>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}