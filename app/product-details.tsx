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
import { router, useLocalSearchParams } from "expo-router";
import { useCart } from "../context/CartContext";

export default function ProductDetailsScreen() {
  const { productId, productName, productPrice, productImage } = useLocalSearchParams();
  const { addItem } = useCart();
  
  const [selectedSize, setSelectedSize] = useState("M");
  const sizes = ["S", "M", "L", "XL", "XXL"];

  // Map product IDs to their images
  const productImages: Record<string, any> = {
    // Clothes
    "1": require("../assets/images/whiteTshirt (2).png"),
    
    "2": require("../assets/images/tshirt2.png"),
    "3": require("../assets/images/jersey2.jpeg"),
    "4": require("../assets/images/peaple.png"),
    "5": require("../assets/images/cople.png"),
    "6": require("../assets/images/floor.png"),
    "7": require("../assets/images/constractor1.png"),
    "8": require("../assets/images/constractor2.png"),
    // Packaging
    "9": require("../assets/images/package1.png"),
    "10": require("../assets/images/package2.png"),
    // Drinkware
    "11": require("../assets/images/1bottle.png"),
    "12": require("../assets/images/2bottle.png"),
    // Stationery
    "13": require("../assets/images/stat11.png"),
    "14": require("../assets/images/stat22.png"),
    // Vehicle
    "15": require("../assets/images/mcar1.png"),
    "16": require("../assets/images/mmcar.png"),
    // Advertising
    "17": require("../assets/images/logo.jpeg"),
    "18": require("../assets/images/book.jpeg"),
  };

  const handleAddToCart = () => {
    // Parse price string to get number (e.g., "RWF 12,000" -> 12000)
    const priceString = (productPrice as string) || "RWF 12,000";
    const priceNumber = parseInt(priceString.replace(/[^0-9]/g, '')) || 12000;
    
    console.log("Adding to cart:", { productId, productName, priceNumber, selectedSize });
    
    addItem({
      id: `${productId}-${selectedSize}-${Date.now()}`,
      productId: productId as string,
      name: productName as string || "Product",
      price: priceString,
      priceNumber: priceNumber,
      image: productImages[productId as string] || require("../assets/images/tshirt1.png"),
      size: selectedSize,
      customizationFee: 0, // Will be added if customized
    });
    
    alert("Added to cart!");
  };

  const handleStartCustomizing = () => {
  const customizePages: Record<string, string> = {
    "1": "/tshirt1",
    "2": "/tshirt2",
    "3": "/tshirt3",
    "4": "/tshirt4",
    "5": "/tshirt5",
    "6": "/tshirt6",
    "7": "/tshirt7",
    "8": "/tshirt8",
    "9": "/tshirt9",
    "10": "/tshirt10",
    "11": "/tshirt11",
    "12": "/tshirt12",
    "13": "/tshirt13",
    "14": "/tshirt14",
    "15": "/tshirt15",
    "16": "/tshirt16",
    "17": "/tshirt17",
    "18": "/tshirt18",
  };

  const page = customizePages[productId as string];

  if (!page) {
    console.log("Invalid productId:", productId);
    return;
  }

  router.push({
    pathname: page as any,
    params: {
      productId: productId as string,
      productName: productName as string,
    },
  });
};

  return (
    <View style={styles.outerContainer}>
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
          <Text style={styles.title}>Product Details</Text>
          <TouchableOpacity style={styles.bookmarkButton}>
            <Ionicons name="bookmark-outline" size={24} color="#0B1330" />
          </TouchableOpacity>
        </View>

        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
  source={productImages[productId as string]}
  style={styles.productImage}
  resizeMode="contain"
/>
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productName}>
            {productName || "Oversized T-shirt"}
          </Text>
          <Text style={styles.productPrice}>
            {productPrice || "RWF 12,000"}
          </Text>
          
          
        </View>

        {/* Size Selection */}
        <View style={styles.sizeSection}>
          <Text style={styles.sectionTitle}> Size</Text>
          <View style={styles.sizeOptions}>
            {sizes.map((size) => {
              const isSelected = size === selectedSize;
              return (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeButton,
                    isSelected && styles.sizeButtonSelected,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeButtonText,
                      isSelected && styles.sizeButtonTextSelected,
                    ]}
                  >
                    {size}
                  </Text>
                                  
                </TouchableOpacity>

                
              );
            })}
          </View>
        </View>



        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.customizeButton} onPress={handleStartCustomizing}
          
          >
            <Text style={styles.customizeText}>Start Customizing </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#EBEAE6",
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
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
  bookmarkButton: {
    padding: 4,
  },
  imageContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  productImage: {
    width: "100%",
    height: 250,
  },
  productInfo: {
    marginBottom: 25,
  },
  productName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: "600",
    color: "#B08D6B",
    marginBottom: 12,
  },
  productDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  sizeSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 12,
  },
  sizeOptions: {
    flexDirection: "row",
    gap: 10,
  },
  sizeButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#DCDAD4",
    justifyContent: "center",
    alignItems: "center",
  },
  sizeButtonSelected: {
    backgroundColor: "#0B1330",
  },
  sizeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0B1330",
  },
  sizeButtonTextSelected: {
    color: "#FFFFFF",
  },
  actionButtons: {
    gap: 15,
    marginTop: 10,
  },
  addToCartButton: {
    backgroundColor: "#0B1330",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  addToCartText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  customizeButton: {
    backgroundColor: "#B8A587",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    
  },
  customizeText: {
    color: "#0B1330",
    fontSize: 16,
    fontWeight: "bold",
  },
});