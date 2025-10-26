import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  type?: 'text' | 'email' | 'password' | 'number';
}

export function Input({
  label,
  error,
  icon,
  type = 'text',
  className = '',
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <View className="mb-4">
      {label && (
        <Text className="text-neutral-700 font-inter font-medium mb-2">
          {label}
        </Text>
      )}
      
      <View className="relative">
        <View className="flex-row items-center">
          {icon && (
            <View className="absolute left-3 z-10">
              {icon}
            </View>
          )}
          
          <TextInput
            {...props}
            secureTextEntry={isPassword && !showPassword}
            keyboardType={
              type === 'email' ? 'email-address' :
              type === 'number' ? 'numeric' : 'default'
            }
            className={`
              w-full
              bg-white
              border-2 border-neutral-200
              rounded-xl
              px-4 py-3
              text-neutral-800
              font-inter
              focus:border-primary-500
              ${icon ? 'pl-12' : ''}
              ${isPassword ? 'pr-12' : ''}
              ${error ? 'border-red-500' : ''}
              ${className}
            `}
            placeholderTextColor="#9ca3af"
          />
          
          {isPassword && (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              className="absolute right-3"
            >
              {showPassword ? (
                <MaterialIcons name="visibility-off" size={20} color="#6b7280" />
              ) : (
                <MaterialIcons name="visibility" size={20} color="#6b7280" />
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {error && (
        <Text className="text-red-500 text-sm mt-1 font-inter">
          {error}
        </Text>
      )}
    </View>
  );
}