import { Pressable, StyleSheet, View } from "react-native";
import { CustomText } from "../custom-text";

type Props = {
  question: string;
  actionText: string;
  onPress?: () => void;
};

export const FooterText = ({ question, actionText, onPress }: Props) => {
  return (
    <View style={styles.container}>
      <CustomText text={question} textStyle={styles.firstHalf} />
      <Pressable onPress={onPress}>
        <CustomText text={actionText} textStyle={styles.secHalf} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
  },
  firstHalf: {
   fontFamily: "Poppins-Light",
    color: "#868889",
  },
  secHalf: {
    letterSpacing: 1,
  },
});
