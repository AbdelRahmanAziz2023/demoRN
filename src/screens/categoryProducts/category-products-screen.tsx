import { CustomError } from "@/src/components/custom-error";
import { ProductListLoading } from "@/src/components/isLoading/product-list-loading";
import { ProductItem } from "@/src/components/product/product-item";
import { NoItem } from "@/src/components/search/no-item";
import { useGetProductsByCategoryQuery } from "@/src/services/api/productsApi";
import { Product } from "@/src/types/products.types";
import { useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet } from "react-native";

export const CategoryProductsScreen = () => {
  const { category } = useLocalSearchParams();

  const { data, isLoading, error } = useGetProductsByCategoryQuery(
    String(category)
  );

  if (isLoading) return <ProductListLoading />;

  if (error) return <CustomError />;

  if (data?.products.length === 0) return <NoItem />;

  return (
    <FlatList<Product>
      data={data?.products || []}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductItem product={item} />}
      numColumns={2}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
  },
});
