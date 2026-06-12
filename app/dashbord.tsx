import React from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";

import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";

export default function DashboardScreen() {
  const categories = [
    {
      name: "New Arrivals",
      icon: (
        <Ionicons
          name="cart"
          size={22}
          color="#fff"
        />
      ),
    },

    {
      name: "Clothes",
      icon: (
        <Ionicons
          name="shirt-outline"
          size={22}
          color="#fff"
          
        />
        
      ),
      
    },

    {
      name: "Packaging",
      icon: (
        <Feather
          name="package"
          size={22}
          color="#fff"
        />
      ),
    },

    {
      name: "Drinkware",
      icon: (
        <MaterialIcons
          name="emoji-food-beverage"
          size={22}
          color="#fff"
        />
      ),
    },

    {
      name: "Stationery",
      icon: (
        <Ionicons
          name="document-text-outline"
          size={22}
          color="#fff"
        />
      ),
    },

    {
      name: "Advertising",
      icon: (
        <Ionicons
          name="megaphone-outline"
          size={22}
          color="#fff"
        />
      ),
    },

    {
      name: "Vehicle",
      icon: (
        <FontAwesome5
          name="car-side"
          size={20}
          color="#fff"
        />
      ),
    },
  ];

  return (
    <View style={styles.container}>
      
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color="#000"
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>
        Pick Categories
      </Text>

      {/* Categories */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        {categories.map((item, index) => (
          <TouchableOpacity
             key={index}
  style={styles.categoryBtn}
  onPress={() => {
    if (item.name === "Clothes") {
      router.push("/clothes");
    }
    if (item.name === "Vehicle") {
      router.push("/vehicle");
    }
    if (item.name === "Drinkware"){
      router.push("/drinkware")
    }
    if (item.name === "Packaging"){
      router.push("/packaging")
    }

    if (item.name === "Stationery"){
      router.push("/stationery")
    }

  }}
          >
            {item.icon}

            <Text style={styles.categoryText}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F3EF",
    paddingHorizontal: 24,
    paddingTop: 60,
  },

  backBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#ECECEC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 35,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#0B1330",
    marginBottom: 30,
  },

  categoryBtn: {
    height: 72,
    backgroundColor: "#020B2D",
    borderRadius: 40,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 28,
    marginBottom: 20,
  },

  categoryText: {
    color: "#fff",
    fontSize: 20,
    marginLeft: 18,
    fontWeight: "500",
  },
});