import { StyleSheet, View } from "react-native";
import { ProductItemSkeleton } from "../skeletons/product-item-skeleton";

export const ProductListLoading = () => {
  return (
    <View style={styles.container}>
      {Array.from({ length: 3 }).map((_, index) => (
        <View key={index} style={{ flexDirection: "row" }}>
          <ProductItemSkeleton />
          <ProductItemSkeleton />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
});
