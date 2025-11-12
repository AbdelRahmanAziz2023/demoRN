import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "@/src/slices/cartSlice";
import { AppDispatch, RootState } from "@/src/stores/store";
import { useState } from "react";
import { Pressable, StyleSheet, View, ViewStyle } from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { iconImages } from "../../constants/images";
import { CustomText } from "../custom-text";

type Props = {
  getQuantity?: (quantity: number) => void;
  onPress?: () => void;
  style?: ViewStyle;
  stoke?: number;
  id: number;
};

export const PlusMinusButton = ({
  onPress,
  style,
  stoke = 10,
  id,
  getQuantity,
}: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const cartList = useSelector((state: RootState) => state.cart.value);

  const quantity = cartList.find((item) => item.id === id)?.quantity || 0;
  const [value, setValue] = useState(quantity);
  const handleMinus = () => {
    if (value > 0) {
      dispatch(decrementQuantity({ id }));
      const newValue = value - 1;
      setValue(newValue);
      Toast.show({
          type: "success",
          text1: "Quantity decreased",
          visibilityTime: 2000,
          position: "top",
        })

      if (newValue === 0 && onPress) {
        dispatch(removeFromCart({ id }));
        onPress();
        Toast.show({
          type: "success",
          text1: "Removed from cart",
          visibilityTime: 2000,
          position: "top",
        })
      }

      // ✅ Only call if defined
      if (getQuantity) getQuantity(newValue);
    }
  };

  const handlePlus = () => {
    if (value < stoke) {
      dispatch(incrementQuantity({ id }));
      const newValue = value + 1;
      setValue(newValue);
      Toast.show({
          type: "success",
          text1: "Quantity increased",
          visibilityTime: 2000,
          position: "top",
        })

      // ✅ Only call if defined
      if (getQuantity) getQuantity(newValue);
    }
  };

  const Plus = iconImages.plus;
  const Minus = iconImages.minus;

  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={handleMinus} style={styles.button}>
        <Minus />
      </Pressable>

      <CustomText text={value?.toString()} textStyle={styles.value} />

      <Pressable onPress={handlePlus} style={styles.button}>
        <Plus />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  button: {
    padding: 4,
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginHorizontal: 8,
  },
});
