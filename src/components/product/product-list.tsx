import { useGetProductsQuery } from "@/src/services/api/productsApi";
import { Product } from "@/src/types/products.types";
import React from "react";
import { FlatList, StyleSheet } from "react-native";
import { CustomError } from "../custom-error";
import { ProductListLoading } from "../isLoading/product-list-loading";
import { ProductItem } from "./product-item";

export const ProductList = () => {
  const { data, error, isLoading } = useGetProductsQuery(20);

  if (isLoading) return <ProductListLoading />;

  if (error) return <CustomError />;

  return (
    <FlatList<Product>
      data={data?.products || []}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductItem product={item} />}
      numColumns={2}
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      windowSize={4}
      onEndReached={() => {}}
      onEndReachedThreshold={0.5}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
      scrollEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    marginTop: 10,
    justifyContent: "space-around",
    gap: 10,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontWeight: "500",
  },
});
