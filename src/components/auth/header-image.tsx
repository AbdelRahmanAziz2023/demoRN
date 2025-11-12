import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  StyleSheet,
  View
} from "react-native";
import { SvgProps } from "react-native-svg";
import { CustomText } from "../custom-text";

type Props = {
  ImageSrc: React.FC<SvgProps>;
};

export const HeaderImage = ({ ImageSrc }: Props) => {
  return (
    <View style={styles.container}>
      <ImageSrc style={styles.image} />
      <LinearGradient
        colors={["rgba(0,0,0,1)", "rgba(0,0,0,0)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      />
      <CustomText text={"Welcome"} textStyle={styles.title} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  image: {
    alignSelf: "flex-end",
  },
  gradient: {
    position: "absolute",
    width: "100%",
    height: "15%",
  },
  title: {
    position: "absolute",
    top: "5%",
    alignSelf: "center",
    fontSize: 18,
    fontFamily: "Poppins-Medium",
    color: "white",
  },
});
