import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { Input } from '@/components/UI/Input';
import { Button } from '@/components/UI/Button';
import { Camera, CameraType, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Camera as CameraIcon, Image as ImageIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function AddDishScreen() {
  const [dishName, setDishName] = useState('');
  const [dishDescription, setDishDescription] = useState('');
  const [dishPrice, setDishPrice] = useState('');
  const [dishCategory, setDishCategory] = useState('');
  const [dishImage, setDishImage] = useState<string | null>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [galleryPermission, requestGalleryPermission] = ImagePicker.useMediaLibraryPermissions();
  const cameraRef = useRef<Camera>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      await requestCameraPermission();
      await requestGalleryPermission();
    })();
  }, []);

  const pickImage = async () => {
    if (!galleryPermission?.granted) {
      alert('Permission to access camera roll is required!');
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setDishImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    if (!cameraPermission?.granted) {
      alert('Permission to access camera is required!');
      return;
    }
    if (cameraRef.current) {
      let photo = await cameraRef.current.takePictureAsync();
      setDishImage(photo.uri);
    }
  };

  const handleAddDish = () => {
    // Logic to add the new dish
    console.log({
      dishName,
      dishDescription,
      dishPrice,
      dishCategory,
      dishImage,
    });
    // Reset form
    setDishName('');
    setDishDescription('');
    setDishPrice('');
    setDishCategory('');
    setDishImage(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => router.back()} className="p-2 rounded-full bg-white mr-3">
            <ChevronLeft size={24} color="#000" />
          </TouchableOpacity>
          <Text className="text-2xl font-poppins font-bold text-neutral-800">Add New Dish</Text>
        </View>

        <View className="space-y-4">
          <Input
            label="Dish Name"
            placeholder="Enter dish name"
            value={dishName}
            onChangeText={setDishName}
          />
          <Input
            label="Description"
            placeholder="Enter dish description"
            value={dishDescription}
            onChangeText={setDishDescription}
            multiline
            numberOfLines={4}
          />
          <Input
            label="Price"
            placeholder="Enter price"
            value={dishPrice}
            onChangeText={setDishPrice}
            keyboardType="numeric"
          />
          <Input
            label="Category"
            placeholder="Enter category (e.g., Appetizer, Main Course)"
            value={dishCategory}
            onChangeText={setDishCategory}
          />

          <View className="mt-4">
            <Text className="text-lg font-poppins font-semibold text-neutral-800 mb-2">Dish Image</Text>
            {dishImage ? (
              <View className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
                <Image source={{ uri: dishImage }} className="w-full h-full" />
                <TouchableOpacity
                  onPress={() => setDishImage(null)}
                  className="absolute top-2 right-2 bg-black/50 p-2 rounded-full"
                >
                  <Text className="text-white">X</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="flex-row justify-around mb-4">
                <TouchableOpacity
                  onPress={takePhoto}
                  className="flex-1 items-center justify-center bg-white p-4 rounded-xl mr-2"
                >
                  <CameraIcon size={30} color="#000" />
                  <Text className="text-neutral-700 mt-2">Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={pickImage}
                  className="flex-1 items-center justify-center bg-white p-4 rounded-xl ml-2"
                >
                  <ImageIcon size={30} color="#000" />
                  <Text className="text-neutral-700 mt-2">Choose from Gallery</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <Button onPress={handleAddDish} className="bg-primary-500 py-3 rounded-xl">
            <Text className="text-white font-inter font-semibold text-center">Add Dish</Text>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}