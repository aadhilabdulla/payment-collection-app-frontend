import { Link, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { api } from "../../src/api/client";

export default function HomeScreen() {
  const [customers, setCustomers] = useState<any[]>([]);

  const fetchCustomers = async () => {
    const res = await api.get("/customers");
    setCustomers(res.data);
  };

  useFocusEffect(
    useCallback(() => {
      fetchCustomers();
    }, [])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList
        contentContainerStyle={{ padding: 16 }}
        data={customers}
        keyExtractor={(item) => item.accountNumber}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 16,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              backgroundColor: "#fff",
            }}
          >
            <Text style={{ color: "#000", fontWeight: "600" }}>
              Account: {item.accountNumber}
            </Text>
            <Text style={{ color: "#333", marginTop: 4 }}>
              Monthly EMI: ₹{item.monthlyEmi}
            </Text>

            <Text style={{ color: "#dc2626", marginTop: 4, fontWeight: "600" }}>
              Outstanding Due: ₹{item.totalDue}
            </Text>

            <Link
              href={{
                pathname: "/modal",
                params: {
                  accountNumber: item.accountNumber,
                  monthlyEmi: item.monthlyEmi,
                  totalDue: item.totalDue,
                },
              }}
              asChild
            >
              <Pressable
                style={{
                  marginTop: 10,
                  paddingVertical: 10,
                  backgroundColor: "#2563eb",
                  borderRadius: 8,
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  Pay EMI
                </Text>
              </Pressable>
            </Link>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
