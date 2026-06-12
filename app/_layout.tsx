import { Stack } from "expo-router";
import { CartProvider } from "../context/CartContext";


export default function RootLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="verify" />
        <Stack.Screen name="clothes" />
        <Stack.Screen name="packaging" />
        <Stack.Screen name="drinkware" />
        <Stack.Screen name="stationery" />
        <Stack.Screen name="vehicle" />
        <Stack.Screen name="advertising" />
        <Stack.Screen name="product-details" />
        <Stack.Screen name="tshirt1" />
        <Stack.Screen name="dashbord" />
        <Stack.Screen name="favourite" />
        <Stack.Screen name="cart" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="payment" />
        <Stack.Screen name="order-summary" />
        <Stack.Screen name="payment-confirmation" />
        <Stack.Screen name="order-tracking" />
        <Stack.Screen name="profile" />
      </Stack>
    </CartProvider>
  );
}