import { CategoryItem } from "@/src/components/category/category-item";
import { CustomError } from "@/src/components/custom-error";
import { CategoryItemLoading } from "@/src/components/isLoading/category-item-loading";
import { useGetAllProductsCategoriesQuery } from "@/src/services/api/productsApi";
import { mergeCategoriesWithImages } from "@/src/utils/mergeCategories";
import { FlatList, StyleSheet, View } from "react-native";

export const CategoryScreen = () => {
  const { data, isLoading, error } = useGetAllProductsCategoriesQuery();

  const mergedCategories = mergeCategoriesWithImages(data!);

  if (isLoading) {
    return <CategoryItemLoading containerStyle={styles.card} />;
  }

  if (error) {
    return <CustomError />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={mergedCategories}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <CategoryItem
            name={item.name}
            Icon={item.image}
            imageContainerStyle={styles.imageContainer}
            containerStyle={styles.card}
          />
        )}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: "#F7F8FA",
  },
  listContainer: {
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  card: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    margin: 8,
    height: 110,
    width: "29%",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageContainer: {
    width: 65,
    height: 65,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
});
