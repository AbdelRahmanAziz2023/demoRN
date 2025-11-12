import { FavBtn } from "@/src/components/product/favBtn";
import { ProductDetails } from "@/src/components/product/product-details";
import { Product } from "@/src/types/products.types";
import { StyleSheet, View } from "react-native";

type Props = { data: Product };

export const ProductDetailsHeader = ({ data }: Props) => {
  return (
    <View style={styles.topView}>
      <ProductDetails
        name={data!.title}
        price={data!.price}
        amount={data!.weight}
        containerStyle={styles.containerStyle}
      />
      <FavBtn productId={data!.id} />
    </View>
  );
};

const styles = StyleSheet.create({
  topView: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  containerStyle: {
    alignItems: "flex-start",
  },

  heartBtn: {
    marginTop: 4,
    padding: 8,
  },
});
