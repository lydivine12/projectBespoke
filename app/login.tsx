import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { authAPI, setAuthToken } from "../services/api";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = () => {
    if (!email) {
      Alert.alert("Email Required", "Please enter your email first");
      return;
    }

    router.push({
      pathname: "/forgot",
      params: { email },
    });
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login(email, password);
      
      // Store the token if provided
      if (response.access_token || response.token) {
        await setAuthToken(response.access_token || response.token);
      }
      
      Alert.alert("Success", "Login successful!");
      router.push("/home");
    } catch (error: any) {
      Alert.alert("Login Failed", error.message || "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Hey,{"\n"}Welcome{"\n"}Back
      </Text>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={22} color="#8A8A8A" />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#8A8A8A"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={22} color="#8A8A8A" />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#8A8A8A"
          style={styles.input}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="#8A8A8A"
          />
        </TouchableOpacity>
      </View>

      {/* Forgot */}
      <TouchableOpacity onPress={handleForgotPassword}>
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>

      {/* Login */}
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.loginText}>Login</Text>
        )}
      </TouchableOpacity>

      {/* Google */}
      <TouchableOpacity style={styles.googleBtn}>
        <View style={styles.googleButtonContent}>
          <Image
            source={require("../assets/images/google.png")}
            style={styles.googleLogo}
            resizeMode="contain"
          />
          <Text style={styles.googleText}>Continue with Google</Text>
        </View>
      </TouchableOpacity>

      {/* Register */}
      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={styles.bottomText}>
          Don’t have an account? <Text style={styles.signup}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020B2D",
    paddingHorizontal: 25,
    justifyContent: "center",
  },

  title: {
    color: "#fff",
    fontSize: 50,
    fontWeight: "bold",
    marginBottom: 50,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#18213F",
    borderRadius: 35,
    paddingHorizontal: 18,
    height: 65,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#2D3552",
  },

  input: {
    flex: 1,
    color: "#fff",
    marginLeft: 12,
    fontSize: 16,
  },

  forgot: {
    color: "#fff",
    textAlign: "right",
    marginBottom: 35,
    fontWeight: "600",
  },

  loginBtn: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    height: 65,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  loginText: {
    fontSize: 20,
    fontWeight: "bold",
  },

  googleBtn: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    height: 65,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  googleButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  googleLogo: {
    width: 24,
    height: 24,
  },

  googleText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },

  bottomText: {
    textAlign: "center",
    color: "#8A8A8A",
    fontSize: 17,
  },

  signup: {
    color: "#fff",
    fontWeight: "bold",
  },
});