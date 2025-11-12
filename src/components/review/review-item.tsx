import RatingRow from "@/src/screens/product/rating-details";
import { StyleSheet, View } from "react-native";
import { CustomText } from "../custom-text";
import { ReviewHeader } from "./review-header";

type Props = {
  review: any;
};

export const ReviewItem = ({ review }: Props) => {
  return (
    <View style={styles.container}>
      <ReviewHeader name={review.reviewerName} date={review.date} />
      <View style={styles.line} />
      <RatingRow rating={review.rating} size={18} />
      <CustomText textStyle={styles.text} text={review.comment} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    margin: 5,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    gap: 10,
  },

  line: {
    width: "100%",
    height: 1,
    backgroundColor: "#ccc",
  },
  text: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#868889",
  },
});
