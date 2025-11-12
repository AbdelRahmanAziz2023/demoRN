import { Image, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  text: {
    fontSize: 18,
    fontFamily: "Poppins-Medium",
    color: "#868889",
  },
});

export const NoItem = () => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: "https://static.thenounproject.com/png/4440881-200.png" }} style={styles.image} />
      <Text style={styles.text}>No Items</Text>
    </View>
  );
};
