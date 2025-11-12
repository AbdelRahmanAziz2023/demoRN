import { StyleSheet, View, ViewStyle } from "react-native";
import { CustomText } from "../custom-text";

type Props = {
  name: string;
  price: number;
  amount: number;
  containerStyle?: ViewStyle
  
};

export const ProductDetails = ({ name, price, amount, containerStyle }: Props) => {
  const displayTitle =
    name.length > 15
      ? name.slice(0, 15) + "..."
      : name;
  return (
    <View style={[styles.container, containerStyle]}>
      <CustomText text={"$" + price} textStyle={styles.priceText} />
      <CustomText text={displayTitle} textStyle={styles.nameText} />
      <CustomText text={''+amount} textStyle={styles.amountText} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    
  },
  priceText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: "#6CC51D",
  },
  nameText: {
    fontSize: 15,
    fontFamily: "Poppins-SemiBold",
    color: "black",
    overflow: 'hidden',
    lineHeight: 20
  },
  amountText: {
    fontSize: 12,
    fontWeight: "500",
    fontFamily: "Poppins-Medium",
    color: "#868889",
  },
});
