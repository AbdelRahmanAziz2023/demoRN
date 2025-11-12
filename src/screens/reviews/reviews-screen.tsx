import { CustomError } from "@/src/components/custom-error";
import { ReviewsLoading } from "@/src/components/isLoading/reviews-loading";
import { ReviewsList } from "@/src/components/review/reviews-list";
import { useGetProductByIdQuery } from "@/src/services/api/productsApi";
import { useLocalSearchParams } from "expo-router";

export const ReviewsScreen = () => {
  const { id } = useLocalSearchParams();
  const { data, isLoading, error } = useGetProductByIdQuery(Number(id));

  if (isLoading) {
    return <ReviewsLoading />;
  }
  if (error) {
    return <CustomError />;
  }

  return <ReviewsList reviews={data?.reviews} />;
};
