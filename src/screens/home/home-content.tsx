import { CategorySection } from "@/src/components/category/category-section";
import { View } from "react-native";
import { FeaturedProductSection } from "./featured-product-section";
import ImageSlider from "./imageSlider/image-slider";

export const HomeContent = () => {
  return (
    <View>
      <ImageSlider />
      <CategorySection />
      <FeaturedProductSection />
    </View>
  );
};
