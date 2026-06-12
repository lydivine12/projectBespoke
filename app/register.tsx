import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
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
import { authAPI } from "../services/api";

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    // Strong password validation
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !address ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (!strongPassword.test(password)) {
      Alert.alert(
        "Weak Password",
        "Password must contain:\n\n• 8 characters\n• Uppercase letter\n• Lowercase letter\n• Number\n• Special character",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await authAPI.register({
        full_name: fullName,
        email,
        phone_number: phoneNumber,
        address,
        password,
        re_enter_password: confirmPassword,
      });
      
      Alert.alert("Success", "Account created successfully");
      router.push("/login");
    } catch (error: any) {
      Alert.alert("Registration Failed", error.message || "An error occurred during registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.title}>Let’s get{"\n"}started</Text>

        {/* Full Name */}
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={22} color="#8A8A8A" />

          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
        </View>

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

        {/* Phone Number */}
        <View style={styles.inputContainer}>
          <Ionicons name="call-outline" size={22} color="#8A8A8A" />

          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />
        </View>

        {/* Address */}
        <View style={styles.inputContainer}>
          <Ionicons name="location-outline" size={22} color="#8A8A8A" />

          <TextInput
            placeholder="Address"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            autoCapitalize="sentences"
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

        {/* Confirm Password */}
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={22} color="#8A8A8A" />

          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Ionicons
              name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
              size={22}
              color="#8A8A8A"
            />
          </TouchableOpacity>
        </View>

        {/* Signup Button */}
        <TouchableOpacity 
          style={styles.signupBtn} 
          onPress={handleSignup}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.signupText}>Sign Up</Text>
          )}
        </TouchableOpacity>

        {/* Continue With */}
        <Text style={styles.continueText}>Or continue with</Text>

        {/* Google Button */}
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

        {/* Login */}
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.bottomText}>
            Already have an account? <Text style={styles.loginText}>Login</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 25,
    lineHeight: 50,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#18213F",
    borderRadius: 35,
    paddingHorizontal: 18,
    height: 55,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#2D3552",
  },

  input: {
    flex: 1,
    color: "#fff",
    marginLeft: 12,
    fontSize: 16,
  },

  signupBtn: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 15,
  },

  signupText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },

  continueText: {
    textAlign: "center",
    color: "#8A8A8A",
    marginBottom: 15,
    fontSize: 14,
  },

  googleBtn: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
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
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },

  bottomText: {
    textAlign: "center",
    color: "#8A8A8A",
    fontSize: 15,
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 20,
  },
});