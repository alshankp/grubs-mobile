import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const [serverResponse, setServerResponse] = useState("");
  const [loading, setLoading] = useState(true);

  const handlePress = async () => {
    setLoading(true);
    setServerResponse("");

    try {
      const response = await fetch(process.env.EXPO_PUBLIC_BACKEND_API_URL);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      console.log(data);
      setServerResponse(data.message);
    } catch (error) {
      console.error("Fetch error:", error);
      setServerResponse("Error fetching data from backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <View
        className="border-2 border-black h-screen"
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Edit app/index.tsx to edit this screens.</Text>
        <TouchableOpacity onPress={() => router.push("/setting")}>
          <Text>Press Me</Text>
        </TouchableOpacity>
        {serverResponse !== "" && <Text>{serverResponse}</Text>}
      </View>
      <View>
        <Button title="Get Server Time" onPress={handlePress} />
      </View>
    </>
  );
}
