import { Stack } from 'expo-router';

export default function AdminLayout() {
  return (
    <Stack>
      <Stack.Screen name="add-dish" options={{ headerShown: false }} />
    </Stack>
  );
}