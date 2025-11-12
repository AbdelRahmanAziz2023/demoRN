import { StyleSheet, View } from "react-native";
import { CustomText } from "../custom-text";

type Props = {
  title: string;
  subTitle: string;
};

export const Title = ({ title, subTitle }: Props) => {
  return (
    <View style={styles.container}>
      <CustomText text={title} textStyle={styles.title} />
      <CustomText text={subTitle} textStyle={styles.subTitle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 25,
    fontFamily: "Poppins-SemiBold",
    letterSpacing: 1,
  },
  subTitle: {
    letterSpacing: 1,
    color: "#868889",
  },
});
