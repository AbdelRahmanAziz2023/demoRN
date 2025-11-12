import {
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle
} from "react-native";
import { SvgProps } from "react-native-svg";
import { CustomText } from "./custom-text";

type Props = {
  title: string;
  Icon?: React.FC<SvgProps>;
  textStyle?: TextStyle;
  btnStyle ?: ViewStyle;
  onPress?: ()=> void;
};

export const CustomButton = ({
  title,
  Icon,
  textStyle ,
  btnStyle ,
  onPress
}: Props) => {
  return (
    <TouchableOpacity
    onPress={onPress}
      style={[
        styles.button,
        btnStyle,
        Icon ?null: { paddingLeft: 0, justifyContent: "center" },
      ]}
    >
      {Icon ? (
        <Icon />
      ) : null}

      <CustomText text={title} textStyle={ textStyle} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingLeft: 50,
    width: '100%',
    height: 60,
    borderRadius: 5,
    flexDirection: "row",
    gap: 40,
    alignItems: "center",
    shadowColor: "#000",
  },
});
