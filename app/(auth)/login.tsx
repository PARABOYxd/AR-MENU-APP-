import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Mail, Lock, ChefHat } from 'lucide-react-native';
import { Input } from '@/components/UI/Input';
import { Button } from '@/components/UI/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { login, isLoading, error } = useAuth();

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      await login({ email, password });
      router.replace('/(tabs)');
    } catch (err) {
      // Error is handled by context
    }
  };

  const handleDemoLogin = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      setEmail('admin@restaurant.com');
      setPassword('admin123');
    } else {
      setEmail('user@restaurant.com');
      setPassword('user123');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-primary-50 to-accent-50">
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className="flex-1 justify-center px-6 py-12">
          {/* Logo & Title */}
          <View className="items-center mb-8">
            <View className="bg-gradient-to-r from-primary-500 to-accent-500 p-4 rounded-3xl mb-4">
              <ChefHat size={48} color="white" />
            </View>
            <Text className="text-3xl font-poppins font-bold text-neutral-800 mb-2">
              AR Restaurant browser
            </Text>
            <Text className="text-neutral-600 font-inter text-center">
              Experience dining in augmented reality
            </Text>
          </View>

          {/* Demo Buttons */}
          <View className="mb-6 space-y-3">
            <Text className="text-center text-neutral-700 font-inter font-medium mb-2">
              Try Demo Accounts:
            </Text>
            <TouchableOpacity
              onPress={() => handleDemoLogin('admin')}
              className="bg-secondary-500 rounded-xl py-3 px-4 active:bg-secondary-600"
            >
              <Text className="text-white font-inter font-semibold text-center">
                Admin Demo (admin@restaurant.com)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDemoLogin('user')}
              className="bg-tertiary-500 rounded-xl py-3 px-4 active:bg-tertiary-600"
            >
              <Text className="text-white font-inter font-semibold text-center">
                User Demo (user@restaurant.com)
              </Text>
            </TouchableOpacity>
          </View>

          <View className="bg-neutral-200 h-px my-6" />

          {/* Login Form */}
          <View className="space-y-4">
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
              placeholder="Enter your password"
            />

            {error && (
              <Text className="text-red-500 text-sm font-inter text-center">
                {error}
              </Text>
            )}

            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={isLoading}
              fullWidth
              className="mt-6"
            />

            <Link href="/(auth)/reset-password" asChild>
              <TouchableOpacity>
                <Text className="text-primary-600 font-inter text-center mt-4">
                  Forgot your password?
                </Text>
              </TouchableOpacity>
            </Link>
          </View>

          {/* Sign Up Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-neutral-600 font-inter">
              Don't have an account?{' '}
            </Text>
            <Link href="/(auth)/register" asChild>
              <TouchableOpacity>
                <Text className="text-primary-600 font-inter font-semibold">
                  Sign up
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}