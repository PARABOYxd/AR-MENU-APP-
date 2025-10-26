import { Tabs } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { Hop as Home, ShoppingCart, User, Settings, ChartBar as BarChart3, ChefHat } from 'lucide-react-native';

export default function TabsLayout() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  console.log('User role:', user?.role);
  console.log('Is Admin:', isAdmin);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: '#e5e7eb',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarActiveTintColor: '#14b8a6',
        tabBarInactiveTintColor: '#6b7280',
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 12,
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="admin-dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ size, color }) => (
            <BarChart3 size={size} color={color} />
          ),
          href: isAdmin ? "/admin-dashboard" : null,
        }}
      />
      <Tabs.Screen
        name="admin-menu"
        options={{
          title: 'Menu',
          tabBarIcon: ({ size, color }) => (
            <ChefHat size={size} color={color} />
          ),
          href: isAdmin ? "/admin-menu" : null,
        }}
      />
      <Tabs.Screen
        name="admin-orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ size, color }) => (
            <ShoppingCart size={size} color={color} />
          ),
          href: isAdmin ? "/admin-orders" : null,
        }}
      />
      <Tabs.Screen
        name="admin-settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ size, color }) => (
            <Settings size={size} color={color} />
          ),
          href: isAdmin ? "/admin-settings" : null,
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          title: 'Menu',
          tabBarIcon: ({ size, color }) => (
            <Home size={size} color={color} />
          ),
          href: isAdmin ? null : "/",
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ size, color }) => (
            <ShoppingCart size={size} color={color} />
          ),
          href: isAdmin ? null : "/cart",
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ size, color }) => (
            <BarChart3 size={size} color={color} />
          ),
          href: isAdmin ? null : "/orders",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => (
            <User size={size} color={color} />
          ),
          href: isAdmin ? null : "/profile",
        }}
      />
    </Tabs>
  );
}