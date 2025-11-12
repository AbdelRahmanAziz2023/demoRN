import { CustomButton } from "@/src/components/custom-button";
import { CustomError } from "@/src/components/custom-error";
import { CustomText } from "@/src/components/custom-text";
import { PlusMinusButton } from "@/src/components/product/plus-minus-button";
import { ReviewsList } from "@/src/components/review/reviews-list";
import { ProductDetailsSkeleton } from "@/src/components/skeletons/product-details-skeleton";
import { useGetProductByIdQuery } from "@/src/services/api/productsApi";
import { addToCart, changeQuantity } from "@/src/slices/cartSlice";
import { AppDispatch, RootState } from "@/src/stores/store";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { ProductDetailsHeader } from "./product-details-header";
import { ProductDetailsImage } from "./product-details-image";
import RatingRow from "./rating-details";

const { height } = Dimensions.get("window");

export const ProductScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading, error } = useGetProductByIdQuery(Number(id));

  const cartList = useSelector((state: RootState) => state.cart.value);

  const cartItem = cartList.find((item) => item.id === data?.id);

  const [quantity, setQuantity] = useState(cartItem?.quantity ?? 1);

  if (isLoading) {
    return <ProductDetailsSkeleton />;
  }
  if (error) {
    return <CustomError />;
  }

  const seeAllReviews = () => {
    router.push({
      pathname: "/(tabs)/home/product/reviews",
      params: { id: id },
    });
  };

  const handlePress = () => {
    if (quantity === 0) return;
    if (quantity > data!.stock) return;
    if (cartItem) {
      dispatch(changeQuantity({ id: data!.id, quantity: quantity }));
      Toast.show({
        type: "success",
        text1: "Quantity updated",
        visibilityTime: 2000,
        position: "top",
      });
    } else {
      dispatch(addToCart({ id: data!.id, quantity: quantity }));
      Toast.show({
        type: "success",
        text1: "Added to cart",
        visibilityTime: 2000,
        position: "top",
      });
    }
  };
  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(newQuantity);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <ProductDetailsImage imageSrc={data!.thumbnail} />
        <View style={styles.card}>
          <ProductDetailsHeader data={data!} />

          <RatingRow
            rating={data!.rating}
            reviews={data!.reviews.length}
            size={16}
          />

          <CustomText
            textStyle={styles.description}
            text={data!.description ?? "No description available"}
          />

          <PlusMinusButton
            stoke={data!.stock}
            style={styles.plusMinusContainer}
            id={data!.id}
            getQuantity={handleQuantityChange}
          />

          <CustomButton
            title="Add to cart"
            btnStyle={styles.btnStyle}
            textStyle={styles.btnTextStyle}
            onPress={handlePress}
          />

          <ReviewsList reviews={data?.reviews.slice(0, 3)} />

          <Pressable onPress={seeAllReviews}>
            <CustomText text="See all reviews" textStyle={styles.seeAll} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollContainer: {
    flexGrow: 1,
    minHeight: height,
    backgroundColor: "#FFFFFF",
    justifyContent: "flex-start",
  },

  card: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 22,
    paddingVertical: 25,
    backgroundColor: "#F9FAFB",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    gap: 16,
  },

  description: {
    color: "#555",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },

  plusMinusContainer: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  btnStyle: {
    backgroundColor: "#6CC51D",
    borderRadius: 12,
    paddingVertical: 16,
    shadowColor: "#6CC51D",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  btnTextStyle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  seeAll: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6CC51D",
  },
});
