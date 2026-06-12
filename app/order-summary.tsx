import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useCart } from "../context/CartContext";

export default function OrderSummaryScreen() {
  const { state, getTotal } = useCart();

  const handleConfirmPay = () => {
    router.push("/payment-confirmation" as any);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0B1330" />
        </TouchableOpacity>
        <Text style={styles.title}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressStep}>
            <View style={styles.stepIconActive}>
              <Ionicons name="location" size={20} color="#FFFFFF" />
            </View>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <View style={styles.stepIconActive}>
              <Ionicons name="card" size={20} color="#FFFFFF" />
            </View>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <View style={styles.stepIconActive}>
              <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
            </View>
          </View>
        </View>

        {/* Order Summary Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <Text style={styles.sectionSubtitle}>Review carefully before final confirmation</Text>

          {/* Items Card */}
          <View style={styles.summaryCard}>
            <Text style={styles.cardSectionTitle}>ITEMS</Text>
            
            {state.items.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <Image source={item.image} style={styles.itemImage} resizeMode="contain" />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name} ({item.size}) x{item.quantity}</Text>
                  <Text style={styles.itemPrice}>RWF {item.priceNumber.toLocaleString()}</Text>
                </View>
              </View>
            ))}
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Customization fee</Text>
              <Text style={styles.summaryValue}>RWF 5,000</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>Free</Text>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>RWF {getTotal().toLocaleString()}</Text>
            </View>
          </View>

          {/* Delivering To Section */}
          <View style={styles.infoSection}>
            <View style={styles.infoHeader}>
              <Text style={styles.infoTitle}>DELIVERING TO</Text>
              <TouchableOpacity>
                <Text style={styles.editLink}>Edit</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.infoLabel}>Name: Ikirezi Henriette</Text>
            <Text style={styles.infoLabel}>Location: Kigali, Kicukiro</Text>
          </View>

          {/* Payment Section */}
          <View style={styles.infoSection}>
            <View style={styles.infoHeader}>
              <Text style={styles.infoTitle}>PAYMENT</Text>
              <TouchableOpacity>
                <Text style={styles.editLink}>Edit</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.infoLabel}>Method: MTN Momo</Text>
            <Text style={styles.infoLabel}>Number: +250 78830 9781</Text>
          </View>
        </View>

        {/* Terms */}
        <Text style={styles.termsText}>
          By confirming you agree to our Terms & Privacy Policy
        </Text>

        {/* Confirm & Pay Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmPay}>
          <Text style={styles.confirmButtonText}>Confirm & Pay RWF {getTotal().toLocaleString()}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EBEAE6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#EBEAE6",
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0B1330",
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  progressStep: {
    alignItems: "center",
  },
  stepIconActive: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#0B1330",
    justifyContent: "center",
    alignItems: "center",
  },
  progressLine: {
    width: 40,
    height: 2,
    backgroundColor: "#0B1330",
    marginHorizontal: 5,
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  cardSectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 15,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0B1330",
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: "#666",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#666",
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0B1330",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0B1330",
  },
  infoSection: {
    marginBottom: 20,
  },
  infoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0B1330",
  },
  editLink: {
    fontSize: 14,
    color: "#B08D6B",
    fontWeight: "600",
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  termsText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    marginBottom: 20,
  },
  confirmButton: {
    backgroundColor: "#0B1330",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
