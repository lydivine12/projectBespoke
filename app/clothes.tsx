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

export default function PackagingScreen() {
  // Keep track of the active tab by name
  const [selectedCategory, setSelectedCategory] = useState("Clothes");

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
        {/* Product 1:  */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes1" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/tshirt12.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/tshirt12.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>over risedTshirt</Text>
          <Text style={styles.productPrice}>RWF 12,000</Text>
        </TouchableOpacity>

         {/* Product 2:  */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes2" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/tshirt222.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/tshirt222.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Polo Tshirt</Text>
          <Text style={styles.productPrice}>RWF 12,000</Text>
        </TouchableOpacity>

         {/* Product 3: */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes3" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/jersey22.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/jersey22.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Sport T-shirt</Text>
          <Text style={styles.productPrice}>RWF 9,000</Text>
        </TouchableOpacity>

         {/* Product 4:  */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes4" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/peaplee.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/peaplee.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Shirt</Text>
          <Text style={styles.productPrice}>RWF 15,000</Text>
        </TouchableOpacity>

         {/* Product 5:  */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes5" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/coplee.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/coplee.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Hoodie</Text>
          <Text style={styles.productPrice}>RWF 9,000</Text>
        </TouchableOpacity>

         {/* Product 6:  */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes6" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/cap.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/cap.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Cap</Text>
          <Text style={styles.productPrice}>RWF 5,000</Text>
        </TouchableOpacity>

         {/* Product 7: */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes7" as any,
            params: {
              productId: "11",
              productName: "Bottles",
              productPrice: "RWF 8,000",
              productImage: "../assets/images/constractor11.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/constractor11.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Jumpsuit</Text>
          <Text style={styles.productPrice}>RWF 18,000</Text>
        </TouchableOpacity>

        {/* Product 8: */}
        <TouchableOpacity 
          style={styles.productCard}
          onPress={() => router.push({
            pathname: "/clothes8" as any,
            params: {
              productId: "12",
              productName: "Mug",
              productPrice: "RWF 6,000",
              productImage: "../assets/images/constractor22.png"
            }
          })}
        >
          <View style={styles.imageBackground}>
            <Image
              source={require("../assets/images/constractor22.png")} 
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.productTitle}>Vest</Text>
          <Text style={styles.productPrice}>RWF 18,000</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6E5E0",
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