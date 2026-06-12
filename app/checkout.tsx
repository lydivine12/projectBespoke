import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function CheckoutScreen() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [saveAddress, setSaveAddress] = useState(true);

  const handleContinue = () => {
    if (!fullName || !phone || !streetAddress || !city) {
      alert("Please fill in all required fields");
      return;
    }
    router.push("/payment" as any);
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
            <View style={styles.stepIconInactive}>
              <Ionicons name="card" size={20} color="#999" />
            </View>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressStep}>
            <View style={styles.stepIconInactive}>
              <Ionicons name="checkmark-circle" size={20} color="#999" />
            </View>
          </View>
        </View>

        {/* Delivery Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Information</Text>
          <Text style={styles.sectionSubtitle}>Where should we send your order?</Text>

          {/* Full Name */}
          <View style={styles.inputWrapper}>
            <Ionicons name="person" size={20} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#999"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          {/* Phone Number */}
          <View style={styles.inputWrapper}>
            <Ionicons name="call" size={20} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="+250 XXX XXX XXX"
              placeholderTextColor="#999"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          {/* Street Address */}
          <View style={styles.inputWrapper}>
            <Ionicons name="location" size={20} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Street Address"
              placeholderTextColor="#999"
              value={streetAddress}
              onChangeText={setStreetAddress}
            />
          </View>

          {/* Apartment or Suite */}
          <View style={styles.inputWrapper}>
            <Ionicons name="location" size={20} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Apartment or Suite"
              placeholderTextColor="#999"
              value={apartment}
              onChangeText={setApartment}
            />
          </View>

          {/* City */}
          <View style={styles.inputWrapper}>
            <Ionicons name="location" size={20} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="City"
              placeholderTextColor="#999"
              value={city}
              onChangeText={setCity}
            />
          </View>

          {/* Save Address Toggle */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggle, saveAddress && styles.toggleOn]}
              onPress={() => setSaveAddress(!saveAddress)}
            >
              <View style={[styles.toggleCircle, saveAddress && styles.toggleCircleOn]} />
            </TouchableOpacity>
            <Text style={styles.toggleLabel}>Save this Address for future orders</Text>
          </View>

          {/* Delivery Info Banner */}
          <View style={styles.deliveryBanner}>
            <Text style={styles.deliveryBannerText}>Free delivery · 2–5 business days</Text>
          </View>
        </View>

        {/* Continue to Payment Button */}
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continue to payment →</Text>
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
  toggleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E0E0E0",
    padding: 2,
    marginRight: 12,
  },
  toggleOn: {
    backgroundColor: "#0B1330",
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  toggleCircleOn: {
    marginLeft: "auto",
  },
  toggleLabel: {
    fontSize: 14,
    color: "#0B1330",
  },
  deliveryBanner: {
    backgroundColor: "#0B1330",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignSelf: "flex-start",
  },
  deliveryBannerText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  continueButton: {
    backgroundColor: "#0B1330",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
