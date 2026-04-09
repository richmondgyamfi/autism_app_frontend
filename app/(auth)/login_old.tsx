import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //   const handleLogin = async () => {
  //     try {
  //       const response = await fetch("http://127.0.0.1:8001/api/login", {
  //         //   const response = await fetch("http://autism_connect.test/api/login", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           email,
  //           password,
  //         }),
  //       });

  //       const data = await response.json();

  //       if (response.ok) {
  //         // Save token
  //         await AsyncStorage.setItem("token", data.token);

  //         // Redirect to dashboard
  //         router.replace("/(tabs)/dashboard");
  //       } else {
  //         Alert.alert("Login Failed", data.message || "Invalid credentials");
  //       }
  //     } catch (error) {
  //       Alert.alert("Error", "Unable to connect to server");
  //     }
  //   };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      {/* <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.text}>Login</Text>
      </TouchableOpacity> */}

      <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
        <Text style={{ marginTop: 10 }}>Go to Signup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
  input: {
    borderWidth: 1,
    marginVertical: 10,
    padding: 10,
    borderRadius: 6,
  },
  button: {
    backgroundColor: "#5E4BB6",
    padding: 15,
    alignItems: "center",
    borderRadius: 6,
  },
  text: { color: "#fff", fontWeight: "bold" },
});
