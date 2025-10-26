import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Search, ListFilter as Filter, CreditCard as Edit, Trash2, Eye } from 'lucide-react-native';
import { DishCard } from '@/components/Restaurant/DishCard';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { Dish } from '@/types/restaurant';

// Mock dishes data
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
    available: false,
    rating: 4.7,
    reviews: 156,
    preparationTime: 20,
  },
];

const categories = ['All', 'Appetizer', 'Main Course', 'Dessert', 'Drinks'];

export default function AdminMenuScreen() {
  const [dishes, setDishes] = useState<Dish[]>(mockDishes);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || dish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddDish = () => {
    console.log('Add new dish');
  };

  const handleEditDish = (dish: Dish) => {
    console.log('Edit dish:', dish.id);
  };

  const handleDeleteDish = (dishId: string) => {
    setDishes(dishes.filter(dish => dish.id !== dishId));
  };

  const handleToggleAvailability = (dishId: string) => {
    setDishes(dishes.map(dish =>
      dish.id === dishId ? { ...dish, available: !dish.available } : dish
    ));
  };

  const getStats = () => {
    return {
      total: dishes.length,
      available: dishes.filter(d => d.available).length,
      unavailable: dishes.filter(d => !d.available).length,
      categories: new Set(dishes.map(d => d.category)).size,
    };
  };

  const stats = getStats();

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      {/* Header */}
      <View className="px-4 py-6 bg-white shadow-sm">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-2xl font-poppins font-bold text-neutral-800">
              Menu Management
            </Text>
            <Text className="text-neutral-600 font-inter">
              Manage your restaurant menu
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleAddDish}
            className="bg-gradient-to-r from-primary-500 to-accent-500 p-3 rounded-2xl"
          >
            <Plus size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View className="flex-row justify-between mb-4">
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-neutral-800">
              {stats.total}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Total Dishes
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-success-600">
              {stats.available}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Available
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-red-600">
              {stats.unavailable}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Unavailable
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-poppins font-bold text-secondary-600">
              {stats.categories}
            </Text>
            <Text className="text-neutral-600 font-inter text-sm">
              Categories
            </Text>
          </View>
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
                key={category}
                onPress={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full ${
                  selectedCategory === category
                    ? 'bg-primary-500'
                    : 'bg-neutral-200'
                }`}
              >
                <Text
                  className={`font-inter font-medium ${
                    selectedCategory === category
                      ? 'text-white'
                      : 'text-neutral-700'
                  }`}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Dishes List */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <Card variant="elevated" padding="none" className="mb-4">
            <View className="p-4">
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1">
                  <Text className="text-lg font-poppins font-semibold text-neutral-800">
                    {item.name}
                  </Text>
                  <Text className="text-neutral-600 font-inter text-sm">
                    {item.category} • ${item.price.toFixed(2)}
                  </Text>
                </View>
                
                <View className={`px-3 py-1 rounded-full ${
                  item.available ? 'bg-success-100' : 'bg-red-100'
                }`}>
                  <Text className={`font-inter text-sm font-medium ${
                    item.available ? 'text-success-700' : 'text-red-700'
                  }`}>
                    {item.available ? 'Available' : 'Unavailable'}
                  </Text>
                </View>
              </View>
              
              <Text className="text-neutral-600 font-inter text-sm mb-4" numberOfLines={2}>
                {item.description}
              </Text>
              
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center">
                  <Text className="text-neutral-600 font-inter text-sm">
                    ⭐ {item.rating} ({item.reviews}) • {item.preparationTime}min
                  </Text>
                </View>
                
                <View className="flex-row space-x-2">
                  <TouchableOpacity
                    onPress={() => handleToggleAvailability(item.id)}
                    className="p-2 bg-neutral-100 rounded-xl"
                  >
                    <Eye size={16} color="#6b7280" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleEditDish(item)}
                    className="p-2 bg-primary-100 rounded-xl"
                  >
                    <Edit size={16} color="#14b8a6" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteDish(item.id)}
                    className="p-2 bg-red-100 rounded-xl"
                  >
                    <Trash2 size={16} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Card>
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