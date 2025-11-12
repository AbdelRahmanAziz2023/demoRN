import React from "react";
import { StyleSheet, View } from "react-native";
import { Skeleton } from "react-native-skeletons";

export const ProductItemSkeleton = () => {
  return (
    <View style={styles.container}>
      <View style={styles.heartPlaceholder}>
        <Skeleton width={20} height={20} borderRadius={10} />
      </View>

      <Skeleton
        width={85}
        height={85}
        borderRadius={100}
        style={styles.image}
      />

      <Skeleton
        width={50}
        height={15}
        borderRadius={4}
        style={{ marginTop: 4 }}
      />
      <Skeleton
        width={80}
        height={15}
        borderRadius={4}
        style={{ marginTop: 8 }}
      />

      <Skeleton
        width={"90%"}
        height={30}
        borderRadius={10}
        style={{ marginTop: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: "50%",
    flex: 1,
    gap: 8,
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 20,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: "center",
  },
  heartPlaceholder: {
    alignSelf: "flex-end",
    marginRight: 8,
  },
  image: {
    marginVertical: 10,
  },
});
