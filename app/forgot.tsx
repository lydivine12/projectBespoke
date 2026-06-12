import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function ForgotScreen() {
  const params = useLocalSearchParams();

  const [email, setEmail] = useState(
    params.email?.toString() || ""
  );

  return (
    <View style={styles.container}>
      
      {/* Back */}
      <TouchableOpacity
        onPress={() => router.back()}
      >
        <Ionicons
          name="arrow-back"
          size={28}
          color="#fff"
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>
        Forgot{"\n"}Password
      </Text>

      {/* Description */}
      <Text style={styles.description}>
        Enter your email and we'll send
        you a verification code.
      </Text>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="mail-outline"
          size={22}
          color="#8A8A8A"
        />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#8A8A8A"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/verify",
            params: { email },
          })
        }
      >
        <Text style={styles.buttonText}>
          Send Code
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
    paddingTop: 70,
  },

  title: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 25,
  },

  description: {
    color: "#CFCFCF",
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 40,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#18213F",
    borderRadius: 35,
    paddingHorizontal: 18,
    height: 65,
    borderWidth: 1,
    borderColor: "#2D3552",
    marginBottom: 40,
  },

  input: {
    flex: 1,
    color: "#fff",
    marginLeft: 12,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    height: 65,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
});