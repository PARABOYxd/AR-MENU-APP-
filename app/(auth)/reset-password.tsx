import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Mail, ArrowLeft } from 'lucide-react-native';
import { Input } from '@/components/UI/Input';
import { Button } from '@/components/UI/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function ResetPasswordScreen() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  
  const { resetPassword, isLoading } = useAuth();

  const handleResetPassword = async () => {
    if (!email) {
      setError('Email is required');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    
    try {
      setError('');
      await resetPassword(email);
      setIsSubmitted(true);
    } catch (err) {
      setError('Failed to send reset email. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <SafeAreaView className="flex-1 bg-gradient-to-br from-success-50 to-primary-50">
        <View className="flex-1 justify-center px-6">
          <View className="items-center mb-8">
            <View className="bg-success-500 p-4 rounded-full mb-6">
              <Mail size={32} color="white" />
            </View>
            <Text className="text-2xl font-poppins font-bold text-neutral-800 mb-4 text-center">
              Check your email
            </Text>
            <Text className="text-neutral-600 font-inter text-center mb-8">
              We've sent a password reset link to {email}
            </Text>
          </View>

          <Button
            title="Back to Login"
            onPress={() => router.replace('/(auth)/login')}
            variant="success"
            fullWidth
          />

          <TouchableOpacity
            onPress={() => setIsSubmitted(false)}
            className="mt-4"
          >
            <Text className="text-primary-600 font-inter text-center">
              Try a different email
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-warning-50 to-accent-50">
      <View className="flex-1 px-6 py-8">
        {/* Header */}
        <View className="flex-row items-center mb-8">
          <TouchableOpacity
            onPress={() => router.back()}
            className="p-2 rounded-xl bg-white shadow-sm mr-4"
          >
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <Text className="text-xl font-poppins font-semibold text-neutral-800">
            Reset Password
          </Text>
        </View>

        <View className="flex-1 justify-center">
          <View className="items-center mb-8">
            <View className="bg-gradient-to-r from-warning-500 to-accent-500 p-4 rounded-3xl mb-6">
              <Mail size={48} color="white" />
            </View>
            <Text className="text-2xl font-poppins font-bold text-neutral-800 mb-4 text-center">
              Forgot Password?
            </Text>
            <Text className="text-neutral-600 font-inter text-center">
              Enter your email and we'll send you a link to reset your password
            </Text>
          </View>

          <Input
            label="Email"
            type="email"
            value={email}
            onChangeText={setEmail}
            error={error}
            icon={<Mail size={20} color="#6b7280" />}
            placeholder="Enter your email"
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Button
            title="Send Reset Link"
            onPress={handleResetPassword}
            loading={isLoading}
            variant="warning"
            fullWidth
            className="mt-6"
          />

          <View className="flex-row justify-center mt-8">
            <Text className="text-neutral-600 font-inter">
              Remember your password?{' '}
            </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text className="text-warning-600 font-inter font-semibold">
                  Sign in
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}