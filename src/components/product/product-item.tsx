import { Product } from "@/src/types/products.types";
import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
import { BottomButton } from "./bottom-button";
import { FavBtn } from "./favBtn";
import { ProductDetails } from "./product-details";
import { ProductImage } from "./product-image";

type Props = {
  product: Product;
};

export const ProductItem = ({ product }: Props) => {
  return (
    <View style={styles.container}>
      <FavBtn productId={product.id} />

      <Link
        href={{
          pathname: "/(tabs)/home/product",
          params: { id: product.id },
        }}
      >
        <View style={styles.subContainer}>
          <ProductImage ProImage={product.thumbnail} />

          <ProductDetails
            name={product.title}
            price={product.price}
            amount={product.weight}
          />
        </View>
      </Link>

      <BottomButton product={product} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "46%",
    gap: 2,
    backgroundColor: "#fff",
    margin: "2%",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: "hidden",
  },
  subContainer: {
    width: "100%",
    flex: 1,
    gap: 2,
    backgroundColor: "#fff",
  },
});
