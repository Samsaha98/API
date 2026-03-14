import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setResult("");

      const API_URL = "http://192.168.0.192:3000/chat"; // Keep or change IP

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: query }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setResult(data.reply);
      } else {
        setResult("Server error");
      }
    } catch (err) {
      console.log(err);
      setResult("Connection error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Gemini</Text>

      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search anything..."
          value={query}
          onChangeText={setQuery}
          style={styles.input}
          onSubmitEditing={search}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={search}
        disabled={loading}
      >
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" />}

      <ScrollView style={styles.resultBox}>
        <Text style={styles.resultText}>{result}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  logo: {
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
    color: "#4285F4",
  },
  searchBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 15,
  },
  input: {
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4285F4",
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  resultBox: {
    maxHeight: 250,
  },
  resultText: {
    fontSize: 16,
  },
});
