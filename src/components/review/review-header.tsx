import { StyleSheet, View } from "react-native";
import { CustomText } from "../custom-text";

type Props = {
  name: string;
  date: string;
};

export const ReviewHeader = ({ name, date }: Props) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.imageContainer} />
      <View style={styles.detailsContainer}>
        <CustomText textStyle={styles.name} text={name} />
        <CustomText textStyle={styles.date} text={date.slice(0, 10)} />
      </View>
    </View>
  );
};

const getRandomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  imageContainer: {
    width: 52,
    height: 52,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: getRandomColor(),
  },
  detailsContainer: {
    // gap: 5,
  },
  name: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
  },
  date: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: "#868889",
  },
});
