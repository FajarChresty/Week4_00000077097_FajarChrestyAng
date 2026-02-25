import { FlatList, Image, SafeAreaView, StatusBar, Text, View } from "react-native";
import styles from "../../AppStyles";
import data from "../../data.json";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.header}>Superbike</Text>

      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={
                item.id === 1
                  ? require("../../assets/images/v4s.jpg")
                  : item.id === 2
                  ? require("../../assets/images/h2.jpg")
                  : require("../../assets/images/r1m.jpg")
              }
              style={styles.image}
              resizeMode="cover"
            />

            <View style={styles.textContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.category || "Premium"}</Text>
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description} numberOfLines={2}>
                {item.description || "No description available for this model."}
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}