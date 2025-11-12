import { CustomText } from "@/src/components/custom-text";
import { iconImages } from "@/src/constants/images";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  icon: string;
  label: string;
  onPress?: () => void;
};

export const MenuItem = ({ icon, label }: Props) => {
  const Arrow = iconImages.arrow;
  return (
    <TouchableOpacity style={styles.menuItem}>
      <View style={styles.menuLeft}>
        <CustomText text={icon} textStyle={styles.menuIcon} />
        <CustomText text={label} textStyle={styles.menuText} />
      </View>
      <Arrow />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 10,
    color: "#22c55e",
  },
  menuText: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "500",
  },
});
