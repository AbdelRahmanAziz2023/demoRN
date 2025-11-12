import { addToCart } from "@/src/slices/cartSlice";
import { AppDispatch, RootState } from "@/src/stores/store";
import { Product } from "@/src/types/products.types";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AddProduct } from "./add-product";
import { PlusMinusButton } from "./plus-minus-button";

type Props = {
  product: Product;
};

export const BottomButton = ({ product }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.cart.value);
  const [isAddToCart, setIsAddToCart] = useState(false);

  const itemInCart = cart.find((item) => item.id === product.id);
  const quantity = itemInCart?.quantity || 0;
  useEffect(() => {
    setIsAddToCart(quantity > 0);
  }, [quantity]);

  const handlePress = () => {
    if (!isAddToCart) {
      dispatch(addToCart({ id: product.id, quantity: 1 }));
    }
    setIsAddToCart((prev) => !prev);
  };

  const component = isAddToCart ? (
    <PlusMinusButton
      stoke={product.stock}
      id={product.id}
      onPress={handlePress}
    />
  ) : (
    <AddProduct onPress={handlePress} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.line} />
      {component}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    gap: 5,
  },
  line: {
    width: "100%",
    height: 1,
    backgroundColor: "#E6F2EA",
  },
});
