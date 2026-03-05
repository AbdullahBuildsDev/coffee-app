import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth/register" />
        <Stack.Screen name="auth/login" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="detail/[id]" />
        <Stack.Screen name="order/[id]" />
        <Stack.Screen name="payment/easypaisa" />
        <Stack.Screen name="payment/card" />
        <Stack.Screen name="confirmed" />
        <Stack.Screen name="tracking/[orderId]" />
      </Stack>
    </>
  );
}
