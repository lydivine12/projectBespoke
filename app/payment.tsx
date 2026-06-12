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

export default function PaymentScreen() {
  const [paymentMethod, setPaymentMethod] = useState<"mobile" | "card" | null>(null);
  const [mobileNumber, setMobileNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayNow = () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }
    if (paymentMethod === "mobile" && !mobileNumber) {
      alert("Please enter your mobile money number");
      return;
    }
    if (paymentMethod === "card" && (!cardNumber || !expiry || !cvv)) {
      alert("Please enter your card details");
      return;
    }
    router.push("/order-summary" as any);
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
            <View style={styles.stepIconInactive}>
              <Ionicons name="checkmark-circle" size={20} color="#999" />
            </View>
          </View>
        </View>

        {/* Payment Method Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <Text style={styles.sectionSubtitle}>Choose how you'd like to pay</Text>

          {/* Mobile Money Card */}
          <TouchableOpacity
            style={[styles.paymentCard, paymentMethod === "mobile" && styles.paymentCardSelected]}
            onPress={() => setPaymentMethod("mobile")}
          >
            <Text style={[styles.paymentCardTitle, paymentMethod === "mobile" && styles.paymentCardTitleSelected]}>
              Mobile Money
            </Text>
            <View style={styles.paymentCardLogos}>
              <Image source={require("../assets/images/mtn.jpeg")} style={styles.paymentLogo} />
              <Image source={require("../assets/images/airtel.png")} style={styles.paymentLogo} />
            </View>
            <View style={[styles.radioButton, paymentMethod === "mobile" && styles.radioButtonSelected]}>
              {paymentMethod === "mobile" && <View style={styles.radioButtonInner} />}
            </View>
          </TouchableOpacity>

          {/* Credit/Debit Card */}
          <TouchableOpacity
            style={[styles.paymentCard, paymentMethod === "card" && styles.paymentCardSelected]}
            onPress={() => setPaymentMethod("card")}
          >
            <Text style={[styles.paymentCardTitle, paymentMethod === "card" && styles.paymentCardTitleSelected]}>
              Credit/Debit Card
            </Text>
            <View style={styles.paymentCardLogos}>
              <Image source={require("../assets/images/visa.png")} style={styles.paymentLogo} />
            </View>
            <View style={[styles.radioButton, paymentMethod === "card" && styles.radioButtonSelected]}>
              {paymentMethod === "card" && <View style={styles.radioButtonInner} />}
            </View>
          </TouchableOpacity>

          {/* Mobile Money Input */}
          {paymentMethod === "mobile" && (
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Enter your Mobile Money number</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="call" size={20} color="#999" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="+250 XXX XXX XXX"
                  placeholderTextColor="#999"
                  value={mobileNumber}
                  onChangeText={setMobileNumber}
                  keyboardType="phone-pad"
                />
              </View>
            </View>
          )}

          {/* Card Details Input */}
          {paymentMethod === "card" && (
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Enter your card details</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="card" size={20} color="#999" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Card number"
                  placeholderTextColor="#999"
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.cardDetailsRow}>
                <View style={[styles.inputWrapper, styles.halfWidth]}>
                  <TextInput
                    style={styles.input}
                    placeholder="MM/YY"
                    placeholderTextColor="#999"
                    value={expiry}
                    onChangeText={setExpiry}
                    keyboardType="numeric"
                  />
                </View>
                <View style={[styles.inputWrapper, styles.halfWidth]}>
                  <TextInput
                    style={styles.input}
                    placeholder="CVV"
                    placeholderTextColor="#999"
                    value={cvv}
                    onChangeText={setCvv}
                    keyboardType="numeric"
                    secureTextEntry
                  />
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Total Amount */}
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total Amount:</Text>
          <Text style={styles.totalAmount}>RWF 15,000</Text>
        </View>

        {/* Secure Payment */}
        <View style={styles.secureSection}>
          <Ionicons name="lock-closed" size={16} color="#666" />
          <Text style={styles.secureText}>Secure Payment Securely Encrypted</Text>
        </View>

        {/* Pay Now Button */}
        <TouchableOpacity style={styles.payButton} onPress={handlePayNow}>
          <Text style={styles.payButtonText}>Pay Now →</Text>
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
  stepIconInactive: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  progressLine: {
    width: 40,
    height: 2,
    backgroundColor: "#E0E0E0",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#E0E0E0",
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
  paymentCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  paymentCardSelected: {
    backgroundColor: "#0B1330",
  },
  paymentCardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0B1330",
  },
  paymentCardTitleSelected: {
    color: "#FFFFFF",
  },
  paymentCardLogos: {
    flexDirection: "row",
    gap: 10,
  },
  paymentLogo: {
    width: 40,
    height: 25,
    resizeMode: "contain",
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  radioButtonSelected: {
    borderColor: "#FFFFFF",
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
  },
  inputSection: {
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0B1330",
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#0B1330",
  },
  cardDetailsRow: {
    flexDirection: "row",
    gap: 15,
  },
  halfWidth: {
    flex: 1,
  },
  totalSection: {
    marginBottom: 10,
  },
  totalLabel: {
    fontSize: 14,
    color: "#666",
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0B1330",
  },
  secureSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  secureText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 8,
  },
  payButton: {
    backgroundColor: "#0B1330",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
