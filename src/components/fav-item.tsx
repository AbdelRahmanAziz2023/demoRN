import React from "react";
import { StyleSheet, View } from "react-native";
import { Product } from "../types/products.types";
import { FavBtn } from "./product/favBtn";
import { ProductDetails } from "./product/product-details";
import { ProductImage } from "./product/product-image";

type FavoriteItemProps = {
  product: Product;
  onAddToCart?: () => void;
};

export const FavoriteItem: React.FC<FavoriteItemProps> = ({
  product,
  onAddToCart,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <ProductImage
          ProImage={product.thumbnail}
          containerStyle={styles.imageContainer}
        />
        <ProductDetails
          name={product.title}
          price={product.price}
          amount={product.weight}
        />
      </View>

      <View style={styles.addButtonContainer}>
        {/* <Pressable onPress={onAddToCart} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </Pressable> */}
        <FavBtn productId={product.id} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    margin: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  detailsContainer: {
    flex: 1,
    gap: 10,
    alignItems: "center",
  },
  imageContainer: {
    width: "30%",
  },
  addButtonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#00cc00",
    borderRadius: 10,
    padding: 10,
  },
});
