import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function ProductDetailScreen() {
  const [selectedSize, setSelectedSize] = useState("M");

  const sizes = ["S", "M", "L", "XL", "XXL"];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Back Button */}ed
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        {/* Product Image */}
        <View style={styles.imageBackground}>
          <Image
            source={require("../assets/images/jersey22.png")}
            style={styles.productImage}
            resizeMode="contain"
          />
        </View>

        {/* Product Info */}
        <Text style={styles.title}>Oversized T-Shirt</Text>
        <Text style={styles.price}>RWF 12,000</Text>

        <View style={styles.divider} />

        {/* Size */}
        <Text style={styles.sectionTitle}>Size</Text>

        <View style={styles.sizeContainer}>
          {sizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeButton,
                selectedSize === size && styles.selectedSize,
              ]}
              onPress={() => setSelectedSize(size)}
            >
              <Text
                style={[
                  styles.sizeText,
                  selectedSize === size && styles.selectedSizeText,
                ]}
              >
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.divider} />

        {/* Choose Path */}
        <Text style={styles.pathTitle}>CHOOSE YOUR PATH</Text>

        {/* Add to Cart */}
        <TouchableOpacity style={styles.cartButton}>
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </TouchableOpacity>

        {/* Start Customizing */}
        <TouchableOpacity
          style={styles.customizeButton}
          onPress={() => router.push("/tshirt3")}
        >
          <Text style={styles.customizeText}>Start Customizing</Text>
          <Ionicons name="arrow-forward" size={20} color="#000" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3EF",
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 40,
  },

  backButton: {
    marginTop: 55,
    marginBottom: 15,
  },

  imageBackground: {
    backgroundColor: "#ECE9E4",
    borderRadius: 10,
    height: 360,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1D2538",
    marginTop: 18,
  },

  price: {
    fontSize: 17,
    color: "#555",
    marginTop: 5,
    marginBottom: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#DDD",
    marginVertical: 16,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
  },

  sizeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  sizeButton: {
    width: 54,
    height: 34,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDD",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F3EF",
  },

  selectedSize: {
    backgroundColor: "#263246",
    borderColor: "#263246",
  },

  sizeText: {
    fontSize: 13,
    color: "#444",
  },

  selectedSizeText: {
    color: "#FFF",
    fontWeight: "600",
  },

  pathTitle: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.5,
    marginBottom: 20,
  },

  cartButton: {
    height: 56,
    backgroundColor: "#263246",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  cartButtonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
  },

  customizeButton: {
    height: 56,
    backgroundColor: "#C8B18B",
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  customizeText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "600",
  },
});