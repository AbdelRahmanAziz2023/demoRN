import { iconImages } from "@/src/constants/images";
import { Pressable, StyleSheet, View } from "react-native";
import { CustomText } from "../custom-text";

type Props = {
  onPress: () => void;
};

export const AddProduct = ({ onPress }: Props) => {

  
  const Shop = iconImages.shop;

  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <Shop />
        <CustomText text={"Add Product"} textStyle={styles.text} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  text: {
    fontSize: 12,
    fontWeight: "500",
    fontFamily: "Poppins-Medium",
    color: "#000",
  },
});
