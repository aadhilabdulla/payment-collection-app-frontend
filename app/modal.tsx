import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { api } from "../src/api/client";

export default function PaymentModal() {
  const { accountNumber, monthlyEmi, totalDue } = useLocalSearchParams();
  const [amount, setAmount] = useState("");

  const submitPayment = async () => {
    try {
      await api.post("/payments", {
        accountNumber,
        amount: Number(amount),
      });
      Alert.alert("Success", "Payment successful", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.error || "Failed");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>
      <Text style={{ color: "#000", fontSize: 16 }}>
        Account: {accountNumber}
      </Text>
      <Text>Monthly EMI: ₹{monthlyEmi}</Text>
      <Text style={{ color: "#dc2626" }}>Outstanding Due: ₹{totalDue}</Text>

      <TextInput
        placeholder="Enter EMI amount"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 6,
          color: "#000",
          backgroundColor: "#fff",
          marginBottom: 12,
        }}
      />

      <Button title="Pay Now" onPress={submitPayment} />
    </SafeAreaView>
  );
}
