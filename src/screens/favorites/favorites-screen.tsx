import { CustomError } from "@/src/components/custom-error";
import { ProductListLoading } from "@/src/components/isLoading/product-list-loading";
import { ProductItem } from "@/src/components/product/product-item";
import { NoItem } from "@/src/components/search/no-item";
import { useGetProductsQuery } from "@/src/services/api/productsApi";
import { RootState } from "@/src/stores/store";
import { useMemo } from "react";
import { FlatList } from "react-native";
import { useSelector } from "react-redux";

export const FavoritesScreen = () => {
  const { data, isLoading, error } = useGetProductsQuery(200);
  const favList = useSelector((state: RootState) => state.fav.value);

  const filteredProducts = useMemo(() => {
    return data?.products.filter((product) =>
      favList.some((fav) => fav.id === product.id)
    );
  }, [data, favList]);

  if (isLoading) return <ProductListLoading />;
  if (error) return <CustomError />;
  if (favList.length === 0) return <NoItem />;

  return (
    <FlatList
      data={filteredProducts}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductItem product={item} />}
      numColumns={2}
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      windowSize={4}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
      contentContainerStyle={{ padding: 10, paddingVertical: 40 }}
    />
  );
};
