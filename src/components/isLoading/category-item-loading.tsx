import { ScrollView, View, ViewStyle } from "react-native";
import { CategoryItemSkeleton } from "../skeletons/category-item-skeleton";

type Props = {
    containerStyle?: ViewStyle
}   

export const CategoryItemLoading = ({containerStyle}: Props) => {
    return  (
          <ScrollView style={{ }}>
            {Array.from({ length: 3 }).map((_, index) => (
              <View key={index} style={{ flexDirection: "row" }}>
                <CategoryItemSkeleton containerStyle={containerStyle} />
                <CategoryItemSkeleton containerStyle={containerStyle} />
                <CategoryItemSkeleton containerStyle={containerStyle} />
              </View>
            ))}
          </ScrollView>
        );
}