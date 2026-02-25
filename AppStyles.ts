import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc", 
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 32,
    fontWeight: "800",
    marginTop: 60,
    marginBottom: 20,
    marginLeft: 10,
    color: "#0f172a",
    letterSpacing: -0.5,
  },
  card: {
    flexDirection: "row", 
    backgroundColor: "#ffffff",
    borderRadius: 24,
    marginBottom: 16,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },
  image: {
    width: 290,
    height: 190,
    borderRadius: 18,
    backgroundColor: "#f1f5f9",
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: "#64748b",
    lineHeight: 18,
  },
  badge: {
    backgroundColor: "#eff6ff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  badgeText: {
    color: "#3b82f6",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  }
});

export default styles;