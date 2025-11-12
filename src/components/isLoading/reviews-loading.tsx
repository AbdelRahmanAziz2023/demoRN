import { ScrollView } from "react-native";
import { ReviewItemSkeleton } from "../skeletons/review-item-skeleton";

export const ReviewsLoading = () => {
    return   <ScrollView style={{ }}>
                {Array.from({ length: 3 }).map((_, index) => (
                 <ReviewItemSkeleton key={index} />
                ))}
              </ScrollView>
};