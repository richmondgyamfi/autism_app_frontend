import { Image } from "expo-image";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { Link } from "expo-router";

export default function SignupScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/autism_logo.jpeg")}
          style={styles.reactLogo}
        />
      }
    >
      {/* Form Header */}
      <View style={styles.formHeader}>
        <Text style={styles.createAccount}>Create Account</Text>
        <Text style={styles.smallText}>Start your journey with us.</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Login Link */}
        <View style={styles.loginRow}>
          <Text style={styles.smallText}>Already have an account?</Text>
          <Link href="/(auth)/login">
            <Text style={styles.loginLink}> Back to Login</Text>
          </Link>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerLink}>Privacy Policy</Text>
        <Text style={styles.footerLink}>Terms of Service</Text>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: 30,
  },

  Viewider: {
    fontSize: 12,
    color: "#ffffff",
  },

  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#f0f0ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  logoText: {
    fontSize: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 11,
    color: "#777",
    marginTop: 5,
    textAlign: "center",
  },

  formHeader: {
    alignItems: "center",
    marginBottom: 20,
  },

  createAccount: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6347b5",
  },

  smallText: {
    fontSize: 14,
    color: "#666",
  },

  form: {
    width: "100%",
    gap: 12,
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#6347b5",
    padding: 15,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },

  loginLink: {
    color: "#6347b5",
    fontWeight: "bold",
  },

  footer: {
    marginTop: 40,
    alignItems: "center",
    width: "100%",
  },

  divider: {
    height: 1,
    width: "80%",
    backgroundColor: "#ddd",
    marginBottom: 10,
  },

  footerLink: {
    fontSize: 12,
    color: "#6347b5",
    marginVertical: 2,
  },

  reactLogo: {
    height: 250,
    width: 400,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
