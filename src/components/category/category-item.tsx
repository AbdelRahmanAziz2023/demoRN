import { CustomText } from "@/src/components/custom-text";
import { useRouter } from "expo-router";
import React, { SVGProps } from "react";
import {
  ImageStyle,
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
// import { SvgProps } from "react-native-svg";

type Props = {
  Icon?: React.FC<SVGProps<SVGSVGElement>>;
  name?: string;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  imageContainerStyle?: ViewStyle;
};

export const CategoryItem = ({
  Icon,
  name,
  containerStyle,
  imageStyle,
  imageContainerStyle,
}: Props) => {
  const router = useRouter();

  const handleOnPress = () => {
    router.push({
      pathname: `/(tabs)/home/category/[category]`,
      params: { category: name! },
    });
  };

  return (
    <Pressable
      style={[styles.container, containerStyle]}
      onPress={handleOnPress}
    >
      <View style={[styles.imageContainer, imageContainerStyle]}>
        {Icon && <Icon width={25} height={25} />}
      </View>
      <CustomText text={name!} textStyle={styles.text} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
    margin: 10,
    alignItems: "center",
  },
  imageContainer: {
    width: 52,
    height: 52,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#6EEA4B",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  text: {
    fontSize: 10,
    fontFamily: "Poppins-Medium",
    color: "#868889",
    textAlign: "center",
    width: 60,
  },
});
