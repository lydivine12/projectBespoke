import React, { useState } from "react";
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

export default function AdvertisingScreen() {
  // Keep track of the active tab by name
  const [selectedCategory, setSelectedCategory] = useState("Advertising");

  // Array mapping display names to your expo-router file routes
  const categories = [
    { name: "Clothes", route: "/clothes" },
    { name: "Packaging", route: "/packaging" },
    { name: "Drinkware", route: "/drinkware" },
    { name: "Stationery", route: "/stationery" },
    { name: "Vehicle", route: "/vehicle" },
    { name: "Advertising", route: "/advertising" },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Row */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0B1330" />
        </TouchableOpacity>
        
        <Text style={styles.title}>Categories</Text>
        
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search-outline" size={24} color="#0B1330" />
        </TouchableOpacity>
      </View>

      {/* Horizontal Categories Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((item) => {
          const isSelected = item.name === selectedCategory;
          return (
            <TouchableOpacity
              key={item.name}
              style={[
                styles.categoryTab,
                isSelected && styles.categoryTabSelected,
              ]}
              onPress={() => {
                setSelectedCategory(item.name);
                // Dynamically navigate to the file route
                router.push(item.route as any); 
              }}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextSelected,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Grid Products Wrapper */}
      <View style={styles.productsWrapper}>
        {/* Product 1: Banner */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/product-details" as any,
            params: {
              productId: "17",
              productName: "Banners",
              productPrice: "RWF 50,000",
              productImage: "../assets/images/logo.jpeg"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/logo.jpeg")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Banners</Text>
          <Text style={styles.productPrice}>RWF 50,000</Text>
        </TouchableOpacity>

        {/* Product 2: Signage */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/product-details" as any,
            params: {
              productId: "18",
              productName: "Signage",
              productPrice: "RWF 30,000",
              productImage: "../assets/images/book.jpeg"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/book.jpeg")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Signage</Text>
          <Text style={styles.productPrice}>RWF 30,000</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EBEAE6",
  },
  scrollContent: {
    paddingTop: 60,
    paddingBottom: 40,
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0B1330",
    textAlign: "center",
    flex: 1,
  },
  searchButton: {
    padding: 4,
  },
  categoriesContainer: {
    maxHeight: 50,
    marginBottom: 25,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 10,
  },
  categoryTab: {
    backgroundColor: "#DCDAD4",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  categoryTabSelected: {
    backgroundColor: "#0B1330",
  },
  categoryText: {
    fontSize: 14,
    color: "#0B1330",
    fontWeight: "500",
  },
  categoryTextSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  productsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  productCard: {
    width: "47%",
    marginBottom: 20,
  },
  imageBackground: {
    backgroundColor: "#DCDAD4",
    borderRadius: 16,
    height: 170,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    padding: 15,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  productTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: "#0B1330",
    fontWeight: "500",
  },
});
