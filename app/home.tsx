import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Feather,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";

import { router } from "expo-router";

import NavBar from "../components/navBar";
import { useCart } from "../context/CartContext";

export default function HomeScreen() {
  const { getTotalItems } = useCart();
  const cartItemCount = getTotalItems();
  return (
    <View style={{ flex: 1, backgroundColor: "#F4F3EF" }}>

      {/* SCROLLABLE CONTENT */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.push("/dashbord")}
          >
            <Ionicons
              name="menu"
              size={28}
              color="#fff"
            />
          </TouchableOpacity>
<TouchableOpacity
  onPress={() => {
    console.log("GOING TO CART");
    router.push("/cart");
  }}
  style={styles.cartButton}
>
            <Ionicons
              name="bag-outline"
              size={24}
              color="#fff"
            />
            {cartItemCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
                <Ionicons
            name="search"
            size={20}
            color="#888"
          />
          <TextInput
            placeholder="Search for product..."
            placeholderTextColor="#888"
            style={styles.searchInput}
          />

          <TouchableOpacity style={styles.searchBtn}>
            <Ionicons
              name="options"
              size={18}
              color="#fff"
            />
          </TouchableOpacity>

              </View>

            )}
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>

          <Ionicons
            name="search"
            size={20}
            color="#888"
          />

          <TextInput
            placeholder="Search for product..."
            placeholderTextColor="#888"
            style={styles.searchInput}
          />

          <TouchableOpacity style={styles.searchBtn}>
            <Ionicons
              name="options"
              size={18}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.banner}>

          <Text style={styles.best}>
            ✦ Best Seller
          </Text>

          <View style={styles.bannerContent}>

            <View>
              <Text style={styles.bannerTitle}>
                Discover the perfect
              </Text>

              <Text style={styles.bannerTitle}>
                branding product!
              </Text>

              <TouchableOpacity
                style={styles.shopBtn}
              >
                <Text style={styles.shopText}>
                  Shop Now
                </Text>
              </TouchableOpacity>
            </View>

            <Image
              source={require("../assets/images/whitetirshirt1.png")}
              style={styles.bannerImage}
            />
          </View>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Branding Categories
          </Text>
        </View>

        <View style={styles.categories}>

          <TouchableOpacity style={styles.categoryItem}>
            <Ionicons
              name="shirt-outline"
              size={22}
              color="#000"
            />
            <Text style={styles.categoryText}>
              Clothes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <Feather
              name="package"
              size={22}
              color="#000"
            />
            <Text style={styles.categoryText}>
              Packaging
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <MaterialIcons
              name="emoji-food-beverage"
              size={22}
              color="#000"
            />
            <Text style={styles.categoryText}>
              Drinkware
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <Ionicons
              name="document-text-outline"
              size={22}
              color="#000"
            />
            <Text style={styles.categoryText}>
              Stationery
            </Text>
          </TouchableOpacity>

        </View>

        {/* Popular */}
        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Popular Services
          </Text>

          <Text style={styles.seeAll}>
            See all
          </Text>
        </View>

        {/* Products */}
        <View style={styles.productsWrapper}>

          <TouchableOpacity style={styles.productCard}>
            <Image
              source={require("../assets/images/whitetirshirt.png")}
              style={styles.productImage}
            />

            <Text style={styles.productTitle}>
              Corporate T-shirts 
              
            </Text>

            <Text style={styles.productPrice}>
              9,000 RWF
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.productCard}>
            <Image
              source={require("../assets/images/jersey22.png")}
              style={styles.productImage}
            />

            <Text style={styles.productTitle}>
              Sport jersey
            </Text>

            <Text style={styles.productPrice}>
            
              9,000 RWF
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.productCard}>
            <Image
              source={require("../assets/images/package1.png")}
              style={styles.productImage}
            />

            <Text style={styles.productTitle}>
              Tote bags
            </Text>

            <Text style={styles.productPrice}>
              Tote inspired
              8,000 RWF
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.productCard}>
            <Image
              source={require("../assets/images/1bottle.png")}
              style={styles.productImage}
            />

            <Text style={styles.productTitle}>
              Bottle
            </Text>

            <Text style={styles.productPrice}>
              Stay hydrated
              8,000 RWF
            </Text>
          </TouchableOpacity>

        </View>

      </ScrollView>

      {/* FIXED NAVIGATION */}
      <NavBar />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F3EF",
  },

  scrollContent: {
    paddingTop: 55,
    paddingHorizontal: 15,
    paddingBottom: 120,
  },

  header: {
    backgroundColor: "#020B2D",
    height: 85,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 18,
  },

  searchContainer: {
    backgroundColor: "#fff",
    height: 55,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 22,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
  },

  searchBtn: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#020B2D",
    justifyContent: "center",
    alignItems: "center",
  },

  banner: {
    backgroundColor: "#101B3D",
    borderRadius: 22,
    padding: 18,
    marginBottom: 25,
  },

  best: {
    color: "#fff",
    marginBottom: 10,
    fontSize: 13,
  },

  bannerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  shopBtn: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 15,
    alignSelf: "flex-start",
  },

  shopText: {
    fontWeight: "bold",
  },

  bannerImage: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  seeAll: {
    color: "#666",
  },

  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },

  categoryItem: {
    alignItems: "center",
  },

  categoryText: {
    marginTop: 8,
    fontSize: 12,
  },

  productsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  productCard: {
    // backgroundColor: "#fff",
    width: "50%",
    borderRadius: 20,
    padding: 15,
    marginBottom: 18,
  },

  productImage: {
    width: "100%",
    height: 130,
    borderRadius: 14,
    marginBottom: 10,
  },

  productTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  productPrice: {
    color: "#666",
  },
  cartButton: {
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: "#FF0000",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
});