import {
  View,
 Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

import { router } from "expo-router";



export default function HomeScreen() {
  return (
    <View style={styles.container}>
      
      {/* Logo */}
     <Image
  source={require("../assets/images/logo.jpeg")}
  style={styles.logo}
/>

      {/* Title */}
      <Text style={styles.title}>
        Designing Your Next{"\n"}Dream.
      </Text>

      {/* Description */}
      <Text style={styles.description}>
        Customize your perfect design,{"\n"}
        place your order  and track {"\n"}
        delivery to your door.
      </Text>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        
        {/* Login */}
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        {/* Sign Up */}
        <TouchableOpacity
          style={styles.signupBtn}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.signupText}>Sign Up</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020B2D",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logo: {
    width: 260,
    height: 260,
    borderRadius: 130,
    marginBottom: 40,
  },

  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 48,
  },

  description: {
    fontSize: 18,
    color: "#CFCFCF",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 80,
  },

  buttonContainer: {
    flexDirection: "row",
    backgroundColor: "#3D4458",
    borderRadius: 40,
    overflow: "hidden",
  },

  loginBtn: {
    backgroundColor: "#F2F2F2",
    paddingVertical: 18,
    paddingHorizontal: 55,
    borderRadius: 40,
  },

  loginText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },

  signupBtn: {
    paddingVertical: 18,
    paddingHorizontal: 55,
  },

  signupText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
});