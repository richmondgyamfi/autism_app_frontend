import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Alert, StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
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

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (): Promise<void> => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://autism_connect.test/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          api_key: "G0677WOh5XOIMHYNJmf3wmcWeMsOrrtMpRRKsTwX53utTNylET",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Login success:", data);
        Alert.alert("Success", "Login successful Check and enter your OTP");
        // 👉 Save token if Laravel returns one
        // await AsyncStorage.setItem("token", data.token);
        router.replace("/(auth)/otpverify");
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
          <Text style={styles.welcomeTitle}>Welcome!</Text>
          <Text style={styles.welcomeText}>Please log in to continue.</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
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
              {loading ? "Checking …" : "Log In"}
            </Text>
          </Pressable>

          {/* <Pressable onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.footerLink}>
              Don't have an account? Sign Up
            </Text>
          </Pressable> */}
          <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
            <Text style={styles.footerLink}>
              Don't have an account? Sign Up
            </Text>
          </TouchableOpacity>

          <Text style={styles.forgot}>Forgot Password?</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.date}>{currentDateTime}</Text>
          <Text style={styles.link}>Privacy Policy</Text>
          <Text style={styles.link}>Terms of Service</Text>
        </View>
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
