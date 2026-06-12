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

export default function VerifyScreen() {
  const params = useLocalSearchParams();

  const email =
    params.email?.toString() || "";

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>
        Account{"\n"}Verification
      </Text>

      <View style={styles.card}>
        
        <Text style={styles.cardTitle}>
          Verify your email account
        </Text>

        <Text style={styles.description}>
          Enter the OTP sent to
        </Text>

        <Text style={styles.email}>
          {email}
        </Text>

        <View style={styles.otpContainer}>
          <TextInput
            style={styles.otpInput}
            maxLength={1}
            keyboardType="number-pad"
          />

          <TextInput
            style={styles.otpInput}
            maxLength={1}
            keyboardType="number-pad"
          />

          <TextInput
            style={styles.otpInput}
            maxLength={1}
            keyboardType="number-pad"
          />

          <TextInput
            style={styles.otpInput}
            maxLength={1}
            keyboardType="number-pad"
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          Confirm Code
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/login")}
      >
        <Text style={styles.login}>
          Back to Login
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
    fontSize: 45,
    fontWeight: "bold",
    marginBottom: 40,
  },

  card: {
    backgroundColor: "#18213F",
    borderRadius: 20,
    padding: 25,
    marginBottom: 40,
  },

  cardTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  description: {
    color: "#CFCFCF",
    fontSize: 16,
  },

  email: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
    marginBottom: 30,
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  otpInput: {
    width: 60,
    height: 60,
    backgroundColor: "#313B57",
    borderRadius: 12,
    color: "#fff",
    textAlign: "center",
    fontSize: 24,
  },

  button: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    height: 65,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
  },

  login: {
    textAlign: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});