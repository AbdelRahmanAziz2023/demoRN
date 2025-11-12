import { StyleSheet, Text, TextStyle } from "react-native";

type Props = {
  textStyle?: TextStyle;
  text: string;
};
export const CustomText = ({ text, textStyle }: Props) => {
  return <Text style={[styles.text, textStyle]}>{text}</Text>;
};

const styles = StyleSheet.create({
  text: {
    fontSize: 15,
    fontFamily: "Poppins-Medium",
    color: "black",
  },
});
