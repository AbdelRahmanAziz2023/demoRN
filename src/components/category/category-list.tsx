import { FlatList } from "react-native";

import { CategoryItem } from "./category-item";

export const CategoryList = () => {
  // if (isLoading) {
  //   return (
  //     <View style={{ flexDirection: "row" }}>
  //       {Array.from({ length: 8 }).map((_, index) => (
  //         <View key={index} style={{ flexDirection: "row" }}>
  //           <CategoryItemSkeleton />
  //         </View>
  //       ))}
  //     </View>
  //   );
  // }

  // if (error) {
  //   return <CustomError />;
  // }

  return (
    <FlatList
      data={[]}
      horizontal
      showsHorizontalScrollIndicator={false}
      windowSize={4}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) => <CategoryItem />}
    />
  );
};
