import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const users = [
  {
    id: "1",
    name: "Kim Dokja",
    email: "dokja.kim@email.com",
    image: require("../../assets/images/dokja.png"),
  },
  {
    id: "2",
    name: "Yoo Jaehwan",
    email: "jaehwan.yoo@email.com",
    image: require("../../assets/images/jaehwan.jpg"),
  },
  {
    id: "3",
    name: "Islat Han",
    email: "han.islat@email.com",
    image: require("../../assets/images/han.jpg"),
  },
];

export default function Profile() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const user = users.find((u) => u.id === id);

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>User Not Found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={user.image} style={styles.image} />

      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>Email: {user.email}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/userList")}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  email: {
    fontSize: 18,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#333",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});