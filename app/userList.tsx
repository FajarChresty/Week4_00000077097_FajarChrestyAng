import { useRouter } from "expo-router";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import dokja from "../assets/images/dokja.png";
import han from "../assets/images/han.jpg";
import jaehwan from "../assets/images/jaehwan.jpg";

const users = [
  {
    id: "1",
    name: "Kim Dokja",
    title: "Omniscient Reader's Viewpoint",
    email: "dokja.kim@email.com",
    image: dokja,
  },
  {
    id: "2",
    name: "Yoo Jaehwan",
    title: "The World After The Fall",
    email: "jaehwan.yoo@email.com",
    image: jaehwan,
  },
  {
    id: "3",
    name: "Islat Han",
    title: "Pick Me Up Infinite Gacha",
    email: "han.islat@email.com",
    image: han,
  },
];

export default function UserList() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User List Page</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}  
        contentContainerStyle={{
            alignItems: "center",
            paddingBottom: 20,
        }}
        renderItem={({ item }) => (
            <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/profile/${item.id}`)}
            >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.subtitle}>{item.title}</Text>
            <Text style={styles.email}>{item.email}</Text>
            </TouchableOpacity>
        )}
        />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/home")}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 40,
      alignItems: "center",
      backgroundColor: "#eee",
    },
  
    title: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 30,
    },
  
    card: {
      width: 300,              
      alignItems: "center",
      backgroundColor: "#f5f5f5",
      padding: 20,
      marginBottom: 25,
      borderRadius: 15,
    },
  
    image: {
      width: 130,
      height: 130,
      borderRadius: 65,
      marginBottom: 12,
    },
  
    name: {
      fontSize: 18,
      fontWeight: "bold",
      textAlign: "center",
    },
  
    subtitle: {
      fontSize: 14,
      fontStyle: "italic",
      textAlign: "center",
      marginBottom: 5,
    },
  
    email: {
      fontSize: 14,
      color: "gray",
      textAlign: "center",
    },
  
    backButton: {
      width: 300,             
      backgroundColor: "#333",
      paddingVertical: 14,
      borderRadius: 10,
      alignItems: "center",
      marginTop: 10,
      marginBottom: 40,
    },
  
    buttonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "bold",
    },
  });