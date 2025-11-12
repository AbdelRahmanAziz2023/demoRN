import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { Skeleton } from "react-native-skeletons";

const { width, height } = Dimensions.get("window");

export const ProductDetailsSkeleton = () => {
  return (
    <View style={styles.container}>
      <Skeleton
        width={width}
        height={height * 0.35}
        borderRadius={0}
        style={styles.image}
      />

      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Skeleton width={180} height={20} borderRadius={6} />
            <Skeleton
              width={120}
              height={18}
              borderRadius={6}
              style={{ marginTop: 10 }}
            />
          </View>
          <Skeleton width={36} height={36} borderRadius={18} />
        </View>

        <View style={styles.ratingRow}>
          <Skeleton width={90} height={14} borderRadius={4} />
          <Skeleton width={40} height={14} borderRadius={4} />
        </View>

        <View style={{ marginTop: 20 }}>
          <Skeleton width={"95%"} height={14} borderRadius={4} />
          <Skeleton
            width={"90%"}
            height={14}
            borderRadius={4}
            style={{ marginTop: 8 }}
          />
          <Skeleton
            width={"80%"}
            height={14}
            borderRadius={4}
            style={{ marginTop: 8 }}
          />
        </View>

        <View style={styles.plusMinus}>
          <Skeleton width={"100%"} height={55} borderRadius={12} />
        </View>

        <Skeleton
          width={"100%"}
          height={55}
          borderRadius={12}
          style={{ marginTop: 15 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  image: {
    backgroundColor: "#E9ECEF",
  },
  card: {
    flex: 1,
    paddingHorizontal: 22,
    paddingVertical: 25,
    backgroundColor: "#F9FAFB",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -20,
    gap: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  plusMinus: {
    marginTop: 20,
  },
});
