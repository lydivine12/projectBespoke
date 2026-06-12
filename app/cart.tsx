import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const {
    state,
    removeItem,
    updateQuantity,
    applyPromo,
    getSubtotal,
    getCustomizationFee,
    getTax,
    getTotal,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "SAVE10") {
      applyPromo("SAVE10", getSubtotal() * 0.1);
    } else if (promoCode.toUpperCase() === "SAVE20") {
      applyPromo("SAVE20", getSubtotal() * 0.2);
    } else {
      alert("Invalid promo code");
    }
  };

  const formatPrice = (price: number) => {
    return `RWF ${price.toLocaleString()}`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0B1330" />
        </TouchableOpacity>
        <Text style={styles.title}>Cart Items</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        {state.items.length === 0 ? (
          <View style={styles.emptyCart}>
            <Ionicons name="cart-outline" size={80} color="#ccc" />
            <Text style={styles.emptyText}>Your cart is empty</Text>
          </View>
        ) : (
          state.items.map((item) => (
            <View key={item.id} style={styles.cartItem}>
              <Image source={item.image} style={styles.itemImage} resizeMode="contain" />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSize}>Size: {item.size}</Text>
                <Text style={styles.itemPrice}>{formatPrice(item.priceNumber)}</Text>
              </View>
              <View style={styles.itemActions}>
                <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.deleteButton}>
                  <Ionicons name="trash-outline" size={20} color="#FF0000" />
                </TouchableOpacity>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    style={styles.quantityButton}
                  >
                    <Ionicons name="remove" size={16} color="#0B1330" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <TouchableOpacity
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    style={styles.quantityButton}
                  >
                    <Ionicons name="add" size={16} color="#0B1330" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}

        {state.items.length > 0 && (
          <>
            {/* Promo Code */}
            <View style={styles.promoSection}>
              <TextInput
                style={styles.promoInput}
                placeholder="Enter promo code"
                placeholderTextColor="#999"
                value={promoCode}
                onChangeText={setPromoCode}
              />
              <TouchableOpacity style={styles.applyButton} onPress={handleApplyPromo}>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>

            {/* Order Summary */}
            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Order Summary</Text>
              
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>{formatPrice(getSubtotal())}</Text>
              </View>
              
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Customization Fee</Text>
                <Text style={styles.summaryValue}>{formatPrice(getCustomizationFee())}</Text>
              </View>
              
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tax (18%)</Text>
                <Text style={styles.summaryValue}>{formatPrice(getTax())}</Text>
              </View>
              
              {state.promoCode && (
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Discount ({state.promoCode})</Text>
                  <Text style={[styles.summaryValue, styles.discountValue]}>
                    -{formatPrice(state.promoDiscount)}
                  </Text>
                </View>
              )}
              
              <View style={styles.divider} />
              
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total Payment</Text>
                <Text style={styles.totalValue}>{formatPrice(getTotal())}</Text>
              </View>
            </View>

            {/* Checkout Button */}
            <TouchableOpacity style={styles.checkoutButton} onPress={() => router.push("/checkout" as any)}>
              <Text style={styles.checkoutText}>Check Out</Text>
            </TouchableOpacity>
          </>
        )}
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
  emptyCart: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 18,
    color: "#999",
    marginTop: 20,
  },
  cartItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 15,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 4,
  },
  itemSize: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: "#B08D6B",
  },
  itemActions: {
    alignItems: "flex-end",
  },
  deleteButton: {
    padding: 8,
    marginBottom: 10,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  quantityButton: {
    padding: 4,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0B1330",
    marginHorizontal: 12,
  },
  promoSection: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginRight: 10,
    color: "#0B1330",
    backgroundColor: "#FFFFFF",
  },
  applyButton: {
    backgroundColor: "#0B1330",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: "center",
  },
  applyText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  summarySection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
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
  discountValue: {
    color: "#00AA00",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 15,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#B08D6B",
  },
  checkoutButton: {
    backgroundColor: "#0B1330",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
  },
  checkoutText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
