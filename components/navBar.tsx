import React from "react";

import {
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function NavBar() {
  return (
    <View style={styles.container}>

      {/* Home */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/home")}
      >
        <Ionicons
          name="home"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

      {/* Dashboard */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/dashbord")}
      >
        <Ionicons
          name="grid-outline"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

      {/* Favourite */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/favourite")}
      >
        <Ionicons
          name="heart-outline"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/profile")}
      >
        <Ionicons
          name="person-outline"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    height: 50,
    backgroundColor: "#101B3D",

    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",

    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,

    paddingBottom: 15,

    elevation: 30,

    zIndex: 999,
  },

  navItem: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});