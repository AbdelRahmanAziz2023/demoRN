import { FlatList, StyleSheet } from "react-native";
import { ReviewItem } from "./review-item";

type Props = {
  reviews: any;
};

export const ReviewsList = ({ reviews }: Props) => {
  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => <ReviewItem review={item} />}
      style={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    marginTop: 20,
    marginHorizontal: 10,
  },
});
