import { useSearchProductsQuery } from "@/src/services/api/productsApi";
import { FlatList } from "react-native";
import { CustomError } from "../custom-error";
import { ProductItem } from "../product/product-item";
import { NoItem } from "./no-item";

type Props = {
  searchTerm: string;
};

export const SearchResult = ({ searchTerm }: Props) => {
  const { data, isLoading, error } = useSearchProductsQuery(searchTerm);

  if(error) return <CustomError/>

  if(data?.products.length === 0) return <NoItem/>

  return (
    <FlatList
      data={data?.products || []}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductItem product={item} />}
      numColumns={2}
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      windowSize={4}
      // contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
};
