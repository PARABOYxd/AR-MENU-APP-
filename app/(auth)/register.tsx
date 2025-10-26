import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Mail, Lock, User, ChefHat } from 'lucide-react-native';
import { Input } from '@/components/UI/Input';
import { Button } from '@/components/UI/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  const { register, isLoading, error } = useAuth();

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;
    
    try {
      await register({ name: name.trim(), email, password });
      router.replace('/(tabs)');
    } catch (err) {
      // Error is handled by context
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-secondary-50 to-tertiary-50">
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className="flex-1 justify-center px-6 py-12">
          {/* Logo & Title */}
          <View className="items-center mb-8">
            <View className="bg-gradient-to-r from-secondary-500 to-tertiary-500 p-4 rounded-3xl mb-4">
              <ChefHat size={48} color="white" />
            </View>
            <Text className="text-3xl font-poppins font-bold text-neutral-800 mb-2">
              Join AR Restaurant
            </Text>
            <Text className="text-neutral-600 font-inter text-center">
              Create your account to start exploring
            </Text>
          </View>

          {/* Registration Form */}
          <View className="space-y-4">
            <Input
              label="Full Name"
              value={name}
              onChangeText={setName}
              error={errors.name}
              icon={<User size={20} color="#6b7280" />}
              placeholder="Enter your full name"
              autoCapitalize="words"
            />

            <Input
              label="Email"
              type="email"
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              icon={<Mail size={20} color="#6b7280" />}
              placeholder="Enter your email"
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              icon={<Lock size={20} color="#6b7280" />}
              placeholder="Create a password"
            />

            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              error={errors.confirmPassword}
              icon={<Lock size={20} color="#6b7280" />}
              placeholder="Confirm your password"
            />

            {error && (
              <Text className="text-red-500 text-sm font-inter text-center">
                {error}
              </Text>
            )}

            <Button
              title="Create Account"
              onPress={handleRegister}
              loading={isLoading}
              variant="secondary"
              fullWidth
              className="mt-6"
            />
          </View>

          {/* Sign In Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-neutral-600 font-inter">
              Already have an account?{' '}
            </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-secondary-600 font-inter font-semibold">
                  Sign in
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}