import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  ViewStyle
} from "react-native";
import { SvgProps } from "react-native-svg";

type Props = {
  placeholder?: string;
  Icon: React.FC<SvgProps>;
  onChangeText?: (text: string) => void;
  secureText?: boolean;
  textInputStyle?: ViewStyle;
};

export const CustomTextField = ({
  placeholder,
  Icon,
  secureText,
  onChangeText,
}: Props) => {
  const [isSecure, setIsSecure] = useState(secureText);

  const handlePress = () => {
    setIsSecure((prev) => !prev);
  };

  const iconName = isSecure ? "eye-outline" : "eye-off-outline";

  return (
    <View style={styles.container}>
      <Icon />
      <TextInput
        placeholder={placeholder}
        onChangeText={onChangeText}
        secureTextEntry={isSecure}
        style={styles.textField}
      />
      {secureText ? (
        <Pressable onPress={handlePress}>
          <Ionicons name={iconName} size={24} color={"#868889"} />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    justifyContent: "space-between",
    borderRadius: 5,
    width: "100%",
    paddingHorizontal: "6%",
  },
  image: { width: 23, height:23},

  textField: {
    flex: 1,
    height: 60,
    marginHorizontal: 10,
    paddingHorizontal: 10,
    fontSize: 15,
    color: "#868889",
    fontFamily: "Poppins-Medium",
    letterSpacing: 1,
    // textOverflow: "ellipsis",
  },
});
