import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Alert, StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import {
    Pressable,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Define your route param list — extend as needed
type RootStackParamList = {
  Home: undefined;
  Signup: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [currentDateTime, setCurrentDateTime] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const updateDateTime = (): void => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentDateTime(formatter.format(now).replace(", ", " • "));
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const [otp, setOtp] = useState<string>("");
  const [user_id, setuser_id] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (): Promise<void> => {
    if (!otp || !user_id) {
      Alert.alert("Error", "Please enter otp and user_id");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://autism_connect.test/api/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            otp,
            user_id: user_id,
            api_key: "G0677WOh5XOIMHYNJmf3wmcWeMsOrrtMpRRKsTwX53utTNylET",
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        if (data.token) {
          await AsyncStorage.setItem("token", data.token);
          console.log("VERIFY OTP RESPONSE:", data.token);
          Alert.alert("Success", "Login successful");

          router.replace("/(tabs)/dashboard");
        }
      } else {
        Alert.alert("Error", data.message || "Login failed");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#f8f9ff", dark: "#1a1625" }}
      headerImage={
        <Image
          source={require("@/assets/images/autism_logo.jpeg")}
          style={styles.reactLogo}
        />
      }
    >
      <View style={styles.container}>
        {/* Welcome */}
        <View style={styles.welcomeBox}>
          <Text style={styles.welcomeTitle}>Hi!</Text>
          <Text style={styles.welcomeText}>
            Please enter your OTP to continue.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <TextInput
            placeholder="OTP"
            placeholderTextColor="#999"
            style={styles.input}
            value={otp}
            onChangeText={setOtp}
          />

          <TextInput
            placeholder="User ID"
            placeholderTextColor="#999"
            style={styles.input}
            value={user_id}
            onChangeText={setuser_id}
          />

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.85 },
              loading && { opacity: 0.6 },
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Logging in…" : "Continue"}
            </Text>
          </Pressable>

          {/* <Pressable onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.footerLink}>
              Don't have an account? Sign Up
            </Text>
          </Pressable> */}
          <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
            <Text style={styles.footerLink}>Back to Login</Text>
          </TouchableOpacity>

          {/* <Text style={styles.forgot}>Forgot Password?</Text> */}
        </View>

        {/* Footer */}
        {/* <View style={styles.footer}>
          <Text style={styles.date}>{currentDateTime}</Text>
          <Text style={styles.link}>Privacy Policy</Text>
          <Text style={styles.link}>Terms of Service</Text>
        </View> */}
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111",
    textAlign: "center",
  },
  primary: {
    color: "#6347b5",
  },
  accent: {
    color: "#e67e22",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12,
    color: "#666",
    textTransform: "uppercase",
  },
  welcomeBox: {
    alignItems: "center",
    marginBottom: 30,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6347b5",
  },
  welcomeText: {
    color: "#666",
    marginTop: 5,
  },
  form: {
    gap: 15,
  },
  input: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#6347b5",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  forgot: {
    textAlign: "center",
    color: "#6347b5",
    marginTop: 10,
  },
  footerLink: {
    textAlign: "center",
    color: "#6347b5",
    marginTop: 10,
  },
  footer: {
    marginTop: 40,
    alignItems: "center",
    gap: 8,
  },
  date: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  link: {
    fontSize: 14,
    color: "#6347b5",
  },
  reactLogo: {
    height: 200,
    width: "100%",
    position: "absolute",
    bottom: 0,
  },
});
