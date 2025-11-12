import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Product } from "../types/products.types";
import { PlusMinusButton } from "./product/plus-minus-button";
import { ProductImage } from "./product/product-image";

type CartItemProps = {
  product: Product;
  quantity: number;
};

export const CartItem: React.FC<CartItemProps> = ({ product, quantity }) => {
  return (
    <View style={styles.container}>
      <ProductImage ProImage={product.thumbnail} />

      {/* Details */}
      <View style={styles.detailsContainer}>
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "#2ecc71" }}>
          ${product.price.toFixed(2)} x {quantity}
        </Text>
        <Text style={{ fontSize: 16, fontWeight: "bold", color: "#000" }}>
          {product.title}
        </Text>
      </View>

      <PlusMinusButton id={product.id} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    gap: 10,
  },
  detailsContainer: {
    flex: 1,
    gap: 10,
  },
});
