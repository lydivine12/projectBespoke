import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useCart } from "../context/CartContext";

export default function PaymentConfirmationScreen() {
  const { getTotal, clearCart } = useCart();

  const handleTrackOrder = () => {
    router.push("/order-tracking" as any);
  };

  const handleBackToHome = () => {
    clearCart();
    router.push("/home" as any);
  };

  return (
    <View style={styles.container}>
      {/* Success Icon */}
      <View style={styles.successContainer}>
        <View style={styles.successCircle}>
          <Ionicons name="checkmark" size={50} color="#FFFFFF" />
        </View>
        <Text style={styles.successTitle}>Payment Successful!</Text>
        <Text style={styles.successSubtitle}>Your order has been successfully placed.</Text>
      </View>

      {/* Receipt Card */}
      <View style={styles.receiptCard}>
        <Text style={styles.receiptTitle}>RECEIPT</Text>
        
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Order No.</Text>
          <Text style={styles.receiptValue}>#012</Text>
        </View>
        
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Total paid</Text>
          <Text style={styles.receiptValue}>RWF {getTotal().toLocaleString()}</Text>
        </View>
        
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Delivery</Text>
          <Text style={styles.receiptValue}>Free</Text>
        </View>
        
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Payment</Text>
          <Text style={styles.receiptValue}>Mobile Money</Text>
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.trackButton} onPress={handleTrackOrder}>
          <Text style={styles.trackButtonText}>Track Order</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.homeButton} onPress={handleBackToHome}>
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },
  successContainer: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 40,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#00AA00",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  receiptCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 16,
    padding: 20,
    marginBottom: 40,
  },
  receiptTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0B1330",
    textAlign: "center",
    marginBottom: 20,
  },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  receiptLabel: {
    fontSize: 14,
    color: "#666",
  },
  receiptValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0B1330",
  },
  buttonContainer: {
    gap: 15,
  },
  trackButton: {
    backgroundColor: "#0B1330",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
  },
  trackButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  homeButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  homeButtonText: {
    color: "#0B1330",
    fontSize: 16,
    fontWeight: "bold",
  },
});
